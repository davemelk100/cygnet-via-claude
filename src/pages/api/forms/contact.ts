import type { APIRoute } from 'astro';
import { createServiceClient } from '../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, phone, topic, message } = body;

    if (!email || !message) {
      return new Response(JSON.stringify({ error: 'Email and message are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabase = createServiceClient();

    const { error } = await supabase.from('form_submissions').insert({
      type: 'contact',
      name:  name  ?? null,
      email: email,
      phone: phone ?? null,
      data:  { topic, message },
    });

    if (error) throw error;

    // Optional: send notification email via Resend
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    if (RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from:    'noreply@cygnetinstitute.org',
          to:      ['info@cygnetinstitute.org'],
          subject: `New contact form submission: ${topic ?? 'General'}`,
          text:    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\nMessage:\n${message}`,
        }),
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('Contact form error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
