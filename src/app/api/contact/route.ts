import nodemailer from "nodemailer";
import {
  EMAIL_REGEX,
  isProjectValue,
  type ProjectValue,
} from "@/config/site";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, type Locale } from "@/i18n/config";
import {
  collectUtm,
  forwardInquiryToCrm,
  isCrmWebhookConfigured,
  resolvePageUrl,
  resolvePhone,
} from "@/lib/crm-webhook";

function resolveLocale(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : "uk";
}

function smtpConfigured() {
  return Boolean(
    process.env.SMTP_USER &&
      process.env.SMTP_APP_PASSWORD &&
      process.env.CONTACT_EMAIL
  );
}

async function sendContactEmail({
  locale,
  name,
  phone,
  email,
  project,
  message,
}: {
  locale: Locale;
  name: string;
  phone: string;
  email: string;
  project: string;
  message: string;
}) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_APP_PASSWORD;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!smtpUser || !smtpPassword || !contactEmail) {
    console.error("SMTP environment variables are missing");
    return false;
  }

  const copy = getDictionary(locale);
  const projectLabel = project
    ? copy.contacts.projectOptions[project as ProjectValue]
    : copy.api.unspecified;

  try {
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

    return true;
  } catch (error) {
    console.error("[CONTACT API ERROR]", error);
    return false;
  }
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

    const canSendEmail = smtpConfigured();
    const canForwardCrm = isCrmWebhookConfigured();

    if (!canSendEmail && !canForwardCrm) {
      console.error("SMTP environment variables are missing");

      return Response.json(
        { error: copy.api.mailUnavailable },
        { status: 500 }
      );
    }

    if (!canSendEmail) {
      console.error("SMTP environment variables are missing");
    }

    const pageUrl = resolvePageUrl(
      body.pageUrl,
      request.headers.get("referer")
    );
    const utm = collectUtm(body, pageUrl);
    const fields: Record<string, string> = { locale };
    if (project) fields.project = project;

    const [emailSent, crmSent] = await Promise.all([
      canSendEmail
        ? sendContactEmail({ locale, name, phone, email, project, message })
        : Promise.resolve(false),
      canForwardCrm
        ? forwardInquiryToCrm({
            name,
            email,
            phone: resolvePhone(phone),
            message,
            pageUrl,
            utm,
            fields,
          })
        : Promise.resolve(false),
    ]);

    if (emailSent || crmSent) {
      return Response.json({
        success: true,
        message: copy.api.success,
      });
    }

    return Response.json(
      {
        error: copy.api.sendFailed,
      },
      { status: 500 }
    );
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
