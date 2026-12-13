import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

export const runtime = "nodejs";

// ==========================================
// VALIDATION
// ==========================================

const PhoneSchema = z
  .string()
  .trim()
  .min(7, "Вкажіть телефон")
  .max(30, "Занадто довгий телефон")
  .regex(/^[0-9+()\-\s]+$/, "Некоректний формат телефону")
  .refine(
    (phone) => phone.replace(/\D/g, "").length >= 7,
    "Некоректний номер телефону",
  );

const OptionalEmailSchema = z.union([
  z.literal(""),
  z.string().email("Некоректна електронна пошта"),
]);

const CommonSchema = z.object({
  firstName: z.string().trim().min(2).max(100),
  phone: PhoneSchema,
  website: z.string().optional().default(""),
});

// B2C
const ResidentialSchema = CommonSchema.extend({
  source: z.literal("residential"),
  lastName: z.string().trim().min(2).max(100),
  email: z.string().email("Некоректна електронна пошта"),
  message: z.string().trim().min(10).max(5000),
});

// B2B
const BusinessSchema = CommonSchema.extend({
  source: z.literal("business"),

  objectType: z.enum([
    "Ангар",
    "Склад",
    "Виробниче приміщення",
    "Комерційне приміщення",
    "Інший об'єкт",
  ]),

  area: z
    .string()
    .trim()
    .max(30)
    .refine(
      (value) =>
        value === "" ||
        (/^\d+([.,]\d+)?$/.test(value) && Number(value.replace(",", ".")) > 0),
      "Вкажіть коректну площу",
    )
    .optional()
    .default(""),

  location: z.string().trim().max(200).optional().default(""),

  companyName: z.string().trim().max(200).optional().default(""),

  email: OptionalEmailSchema.optional().default(""),

  message: z.string().trim().max(5000).optional().default(""),
});

const ContactSchema = z.discriminatedUnion("source", [
  ResidentialSchema,
  BusinessSchema,
]);

// ==========================================
// POST
// ==========================================

export async function POST(req: Request) {
  try {
    let json;

    try {
      json = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON" },
        { status: 400 },
      );
    }

    if (!json || typeof json !== "object" || Array.isArray(json)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request" },
        { status: 400 },
      );
    }

    // Honeypot — захист від спаму
    if (typeof json.website === "string" && json.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Підтримка існуючої B2C-форми
    const data = ContactSchema.parse({
      ...json,
      source: json.source ?? "residential",
    });

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      CONTACT_TO_EMAIL,
      CONTACT_FROM_EMAIL,
      COMPANY_SITE_URL,
      COMPANY_PHONE,
    } = process.env;

    if (
      !SMTP_HOST ||
      !SMTP_PORT ||
      !SMTP_USER ||
      !SMTP_PASS ||
      !CONTACT_TO_EMAIL ||
      !CONTACT_FROM_EMAIL
    ) {
      return NextResponse.json(
        { ok: false, error: "Server mail config missing" },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    // ==========================================
    // ADMIN EMAIL
    // ==========================================

    const isBusiness = data.source === "business";

    const sourceLabel = isBusiness ? "B2B — Бізнес" : "B2C — Загальна сторінка";

    const fullName = isBusiness
      ? data.firstName
      : `${data.firstName} ${data.lastName}`;

    const adminSubject = `Foamix: нова заявка ${
      isBusiness ? "B2B" : "B2C"
    } (${fullName})`;

    const fields: [string, string][] = [
      ["Джерело заявки", sourceLabel],
      [
        "Посадкова сторінка",
        isBusiness
          ? "https://foamix.com.ua/business/"
          : "https://foamix.com.ua/",
      ],
      ["Ім'я", data.firstName],
      ["Телефон", data.phone],
    ];

    if (data.source === "business") {
      fields.push(
        ["Тип об'єкта", data.objectType],
        ["Орієнтовна площа", data.area ? `${data.area} м²` : "Не вказано"],
        ["Місто / область", data.location || "Не вказано"],
        ["Назва підприємства", data.companyName || "Не вказано"],
      );
    } else {
      fields.push(["Прізвище", data.lastName]);
    }

    fields.push(["Email", data.email || "Не вказано"]);

    const message = data.message || "Не вказано";

    const adminText = [
      ...fields.map(([label, value]) => `${label}: ${value}`),
      "",
      "Повідомлення:",
      message,
    ].join("\n");

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2>Нова заявка з сайту Foamix</h2>

        <p style="font-weight: bold; color: #008ac5;">
          ${escapeHtml(sourceLabel)}
        </p>

        <ul>
          ${fields
            .map(
              ([label, value]) => `
                <li>
                  <b>${escapeHtml(label)}:</b>
                  ${escapeHtml(value)}
                </li>
              `,
            )
            .join("")}
        </ul>

        <p><b>Повідомлення:</b></p>

        <p style="white-space: pre-wrap;">
          ${escapeHtml(message)}
        </p>
      </div>
    `;

    await transporter.sendMail({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,

      ...(data.email ? { replyTo: data.email } : {}),

      subject: adminSubject,
      text: adminText,
      html: adminHtml,
    });

    // ==========================================
    // CUSTOMER EMAIL
    // ==========================================

    // Підтвердження надсилаємо лише за наявності email

    if (data.email) {
      const siteUrl = COMPANY_SITE_URL || "https://foamix.com.ua";

      const companyPhone = COMPANY_PHONE || "+380770120077";

      const userSubject = "Foamix — вашу заявку отримано";

      const userText = [
        `Вітаємо, ${data.firstName}!`,
        "",
        "Дякуємо, ви надіслали заявку до Foamix.",
        "Ми отримали ваше повідомлення та зв'яжемося з вами найближчим часом.",
        "",
        `Наш сайт: ${siteUrl}`,
        `Телефон: ${companyPhone}`,
        "",
        "Якщо ваше питання термінове, можете зателефонувати нам напряму.",
        "",
        "З повагою,",
        "Команда Foamix",
      ].join("\n");

      const userHtml = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2>Вітаємо, ${escapeHtml(data.firstName)}!</h2>

          <p>Дякуємо, ви надіслали заявку до <b>Foamix</b>.</p>

          <p>
            Ми отримали ваше повідомлення та зв'яжемося
            з вами <b>найближчим часом</b>.
          </p>

          <p>
            <b>Сайт:</b>
            <a href="${escapeHtml(siteUrl)}">
              ${escapeHtml(siteUrl)}
            </a>
            <br />

            <b>Телефон:</b>
            <a href="tel:${escapeHtml(companyPhone)}">
              ${escapeHtml(companyPhone)}
            </a>
          </p>

          <p>
            Якщо ваше питання термінове,
            можете зателефонувати нам напряму.
          </p>

          <p style="margin-top: 24px;">
            З повагою,<br />
            <b>Команда Foamix</b>
          </p>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: CONTACT_FROM_EMAIL,
          to: data.email,
          subject: userSubject,
          text: userText,
          html: userHtml,
        });
      } catch (err) {
        console.error("CUSTOMER_EMAIL_ERROR", err);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation error",
          issues: err.issues,
        },
        { status: 400 },
      );
    }

    console.error("CONTACT_API_ERROR", err);

    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send contact request",
      },
      { status: 500 },
    );
  }
}

// ==========================================
// HTML ESCAPE
// ==========================================

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
