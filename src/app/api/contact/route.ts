import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, configured: true, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, configured: true, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3) {
    return NextResponse.json(
      { ok: false, configured: true, error: "Please enter a subject (at least 3 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, configured: true, error: "Please write a message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  const toEmail = process.env.CONTACT_TO_EMAIL || "kaprimuskan6@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  // Option 1: Resend API backend
  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Resend API error:", errorText);
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: "Email delivery service rejected the request. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Contact Resend exception:", error);
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Unable to reach the email delivery service right now.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Formspree backend
  if (formspreeEndpoint) {
    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: "Formspree submission failed. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Contact Formspree exception:", error);
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Unable to reach the form endpoint right now.",
        },
        { status: 502 }
      );
    }
  }

  // Honest fallback when no backend credentials are configured
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      error:
        "No email backend is configured on this server yet (RESEND_API_KEY or FORMSPREE_ENDPOINT). Please use the direct email link to reach Muskan.",
    },
    { status: 503 }
  );
}

