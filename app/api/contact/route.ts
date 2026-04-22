import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const projectType = payload.projectType?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !projectType || !message) {
    return NextResponse.json(
      { message: 'Please complete all fields before sending your inquiry.' },
      { status: 400 }
    );
  }

  const subject = encodeURIComponent(`Portfolio inquiry: ${projectType}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`
  );

  return NextResponse.json({
    message:
      'Your message is ready. Your default mail app will open with the details prefilled so you can send it directly.',
    mailto: `mailto:arnocansey1243@gmail.com?subject=${subject}&body=${body}`,
  });
}
