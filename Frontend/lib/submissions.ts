import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const ADMIN_RECIPIENTS = ['official.livengage@gmail.com', 'support@livengage.com'];

const STRAPI_APP_NAME_MAP: Record<string, string> = {
  'Chill Chat (Chamet)': 'Chamet',
  'Vone App (Poppo Live)': 'Poppo Live',
  'Niki Live': 'Niki Live',
  'Bigo Live': 'Bigo Live',
  'Poppo Live': 'Poppo Live',
  Chamet: 'Chamet',
  Mico: 'Mico',
  Tango: 'Tango',
  UpLive: 'UpLive',
  'All Partner Apps': 'Other',
  Other: 'Other',
};

/**
 * Maps form platform labels to Strapi's allowed appName enumeration values.
 */
export function normalizeStrapiAppName(appName?: string): string {
  if (!appName) return 'Other';
  return STRAPI_APP_NAME_MAP[appName] || 'Other';
}

interface SubmissionRouteOptions {
  strapiCollection: 'contact-submissions' | 'agent-submissions';
  subjectPrefix: string;
  introLabel: string;
}

/**
 * Shared handler for contact and agent application API routes.
 */
export async function handleSubmissionPost(request: Request, options: SubmissionRouteOptions) {
  try {
    const body = await request.json();
    const { name, email, phoneNumber, country, appName, message, skipEmail } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const strapiUrl =
      process.env.NEXT_PUBLIC_STRAPI_URL || process.env.NEXT_PUBLIC_API_URL || 'https://api.livengage.com';

    let strapiSuccess = false;
    let strapiErrorDetails: unknown = null;

    try {
      const strapiRes = await fetch(`${strapiUrl}/api/${options.strapiCollection}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            name,
            email,
            phoneNumber,
            country,
            appName: normalizeStrapiAppName(appName),
            message,
          },
        }),
      });

      if (strapiRes.ok) {
        strapiSuccess = true;
      } else {
        const errorData = await strapiRes.json().catch(() => ({ status: strapiRes.status }));
        console.error('Strapi submission failed:', errorData);
        strapiErrorDetails = errorData;
      }
    } catch (strapiError) {
      console.error('Error connecting to Strapi:', strapiError);
      strapiErrorDetails = strapiError;
    }

    if (skipEmail) {
      return NextResponse.json(
        {
          success: true,
          strapiSaved: strapiSuccess,
          message: strapiSuccess ? 'Saved to Strapi.' : 'Strapi save skipped/failed.',
          details: strapiSuccess ? undefined : strapiErrorDetails,
        },
        { status: 200 }
      );
    }

    if (!process.env.EMAIL_APP_PASSWORD) {
      console.warn('EMAIL_APP_PASSWORD not set. Skipping server-side email dispatch.');
      return NextResponse.json(
        {
          success: false,
          strapiSaved: strapiSuccess,
          message: 'Server email is not configured (EMAIL_APP_PASSWORD missing).',
        },
        { status: 500 }
      );
    }

    const senderEmail = process.env.EMAIL_USER || 'official.livengage@gmail.com';
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: senderEmail,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    const safeName = String(name).replace(/[\r\n"]/g, ' ').trim();

    await transporter.sendMail({
      from: `"${safeName}" <${senderEmail}>`,
      replyTo: email,
      to: ADMIN_RECIPIENTS.join(', '),
      subject: `${options.subjectPrefix}: ${safeName}`,
      text: `
You have received a new ${options.introLabel} from the Livengage website:

Name: ${name}
Email: ${email}
Phone Number: ${phoneNumber || 'Not provided'}
Country: ${country || 'Not provided'}
App Name: ${appName || 'Not provided'}

Message:
${message}
      `.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        strapiSaved: strapiSuccess,
        message: 'Message dispatched successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in submission API route:', error);
    return NextResponse.json(
      { success: false, message: 'Server error processing inquiry.' },
      { status: 500 }
    );
  }
}
