import nodemailer from "nodemailer";
import {
  EMAIL_REGEX,
  isProjectValue,
  type ProjectValue,
} from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, type Locale } from "@/i18n/config";

function resolveLocale(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : "uk";
}

export async function POST(request: Request) {
  let locale: Locale = "uk";

  try {
    const body: Record<string, unknown> = await request.json();
    locale = resolveLocale(body.locale);
    const copy = getDictionary(locale);

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const project = typeof body.project === "string" ? body.project : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !phone) {
      return Response.json({ error: copy.api.missingContact }, { status: 400 });
    }

    if (
      name.length > 100 ||
      phone.length > 40 ||
      email.length > 254 ||
      message.length > 5000 ||
      (email && !EMAIL_REGEX.test(email)) ||
      (project && !isProjectValue(project))
    ) {
      return Response.json({ error: copy.api.invalidData }, { status: 400 });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_APP_PASSWORD;
    const contactEmail = process.env.CONTACT_EMAIL;

    if (!smtpUser || !smtpPassword || !contactEmail) {
      console.error("SMTP environment variables are missing");

      return Response.json(
        { error: copy.api.mailUnavailable },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.zoho.eu",
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      requireTLS: true,
      auth: {
        user: smtpUser,
        pass: smtpPassword.replace(/\s/g, ""),
      },
    });

    const projectLabel = project
      ? copy.contacts.projectOptions[project as ProjectValue]
      : copy.api.unspecified;

    await transporter.sendMail({
      from: {
        name: "Portfolio",
        address: smtpUser,
      },
      to: contactEmail,
      replyTo: email || undefined,
      subject: copy.api.subject,
      text: `
${copy.api.intro}

${copy.api.name}: ${name}

${copy.api.phone}: ${phone}

${copy.api.email}: ${email || copy.api.unspecified}

${copy.api.project}: ${projectLabel}

${copy.api.message}:
${message || copy.api.unspecified}
      `,
    });

    return Response.json({
      success: true,
      message: copy.api.success,
    });
  } catch (error) {
    console.error("[CONTACT API ERROR]", error);
    const copy = getDictionary(locale);

    return Response.json(
      {
        error: copy.api.sendFailed,
      },
      { status: 500 }
    );
  }
}
