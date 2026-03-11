import type { APIRoute } from 'astro';
import { createServiceClient } from '../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, phone, location, branch, stage, notes } = body;

    if (!email || !name) {
      return new Response(JSON.stringify({ error: 'Name and email are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const supabase = createServiceClient();

    const { error } = await supabase.from('form_submissions').insert({
      type:  'training',
      name:  name,
      email: email,
      phone: phone ?? null,
      data:  { location, branch, stage, notes },
    });

    if (error) throw error;

    // Optional: Resend notification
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
          subject: `New training application: ${name}`,
          text:    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nLocation: ${location}\nBranch: ${branch}\nTransition Stage: ${stage}\n\nNotes:\n${notes}`,
        }),
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('Training form error:', err);
    return new Response(JSON.stringify({ error: 'Internal server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
