"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { businessContact, businessObjectTypes } from "../data/business";

// ==========================================
// VALIDATION
// ==========================================

const ContactBusinessSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Вкажіть ім'я (мінімум 2 символи)")
    .max(100),

  phone: z
    .string()
    .trim()
    .min(7, "Вкажіть телефон")
    .max(30, "Занадто довгий телефон")
    .regex(/^[0-9+()\-\s]+$/, "Некоректний формат телефону")
    .refine(
      (phone) => phone.replace(/\D/g, "").length >= 7,
      "Некоректний номер телефону",
    ),

  objectType: z
    .string()
    .refine(
      (value) => businessObjectTypes.some((type) => type === value),
      "Оберіть тип об'єкта",
    ),

  area: z
    .string()
    .trim()
    .max(30)
    .refine(
      (value) =>
        value === "" ||
        (/^\d+([.,]\d+)?$/.test(value) && Number(value.replace(",", ".")) > 0),
      "Вкажіть коректну площу",
    ),

  location: z.string().trim().max(200),

  companyName: z.string().trim().max(200),

  email: z.union([
    z.literal(""),
    z.string().email("Некоректна електронна пошта"),
  ]),

  message: z.string().trim().max(5000),

  website: z.string(),
});

type ContactBusinessFormValues = z.infer<typeof ContactBusinessSchema>;

const defaultValues: ContactBusinessFormValues = {
  firstName: "",
  phone: "",
  objectType: "",
  area: "",
  location: "",
  companyName: "",
  email: "",
  message: "",
  website: "",
};

// ==========================================
// COMMON STYLES
// ==========================================

const inputClassName =
  "block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-(--blue)";

const labelClassName = "block text-sm/6 font-semibold text-gray-900";

const errorClassName = "mt-2 text-xs text-red-600";

// ==========================================
// COMPONENT
// ==========================================

export default function ContactBusiness() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactBusinessFormValues>({
    resolver: zodResolver(ContactBusinessSchema),
    defaultValues,
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactBusinessFormValues) => {
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          source: "business",
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      reset(defaultValues);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate bg-white px-6 py-20 lg:px-8"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-xl lg:max-w-4xl">
        {/* TITLE */}

        <h2
          id="contact-title"
          className="mx-auto max-w-3xl text-center text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl text-balance"
        >
          {businessContact.title}
        </h2>

        <p
          id="contact-description"
          className="mx-auto mt-10 text-center text-lg/8 text-gray-600"
        >
          {businessContact.description}
        </p>

        <div className="mt-10 flex flex-col gap-16 sm:gap-y-20 lg:mt-16 lg:flex-row">
          {/* FORM */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:flex-auto"
            noValidate
            aria-labelledby="contact-title"
            aria-describedby="contact-description contact-status"
          >
            {/* HONEYPOT */}

            <div hidden aria-hidden="true">
              <label htmlFor="website">Не заповнюйте це поле</label>

              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("website")}
              />
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {/* FIRST NAME */}

              <div>
                <label htmlFor="firstName" className={labelClassName}>
                  Ваше ім&apos;я *
                </label>

                <div className="mt-2.5">
                  <input
                    id="firstName"
                    {...register("firstName")}
                    type="text"
                    autoComplete="given-name"
                    required
                    aria-invalid={!!errors.firstName}
                    aria-describedby={
                      errors.firstName ? "firstName-error" : undefined
                    }
                    className={inputClassName}
                  />

                  {errors.firstName && (
                    <p id="firstName-error" className={errorClassName}>
                      {errors.firstName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* PHONE */}

              <div>
                <label htmlFor="phone" className={labelClassName}>
                  Телефон *
                </label>

                <div className="mt-2.5">
                  <input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+380"
                    required
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={inputClassName}
                  />

                  {errors.phone && (
                    <p id="phone-error" className={errorClassName}>
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* OBJECT TYPE */}

              <div>
                <label htmlFor="objectType" className={labelClassName}>
                  Тип об&apos;єкта *
                </label>

                <div className="mt-2.5">
                  <select
                    id="objectType"
                    {...register("objectType")}
                    required
                    aria-invalid={!!errors.objectType}
                    aria-describedby={
                      errors.objectType ? "objectType-error" : undefined
                    }
                    className={`${inputClassName} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Оберіть тип об&apos;єкта
                    </option>

                    {businessObjectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  {errors.objectType && (
                    <p id="objectType-error" className={errorClassName}>
                      {errors.objectType.message}
                    </p>
                  )}
                </div>
              </div>

              {/* AREA */}

              <div>
                <label htmlFor="area" className={labelClassName}>
                  Орієнтовна площа, м²
                </label>

                <div className="mt-2.5">
                  <input
                    id="area"
                    {...register("area")}
                    type="text"
                    inputMode="decimal"
                    placeholder="Наприклад, 500"
                    aria-invalid={!!errors.area}
                    aria-describedby={errors.area ? "area-error" : undefined}
                    className={inputClassName}
                  />

                  {errors.area && (
                    <p id="area-error" className={errorClassName}>
                      {errors.area.message}
                    </p>
                  )}
                </div>
              </div>

              {/* LOCATION */}

              <div>
                <label htmlFor="location" className={labelClassName}>
                  Місто / область
                </label>

                <div className="mt-2.5">
                  <input
                    id="location"
                    {...register("location")}
                    type="text"
                    placeholder="Київська область"
                    aria-invalid={!!errors.location}
                    aria-describedby={
                      errors.location ? "location-error" : undefined
                    }
                    className={inputClassName}
                  />

                  {errors.location && (
                    <p id="location-error" className={errorClassName}>
                      {errors.location.message}
                    </p>
                  )}
                </div>
              </div>

              {/* COMPANY NAME */}

              <div>
                <label htmlFor="companyName" className={labelClassName}>
                  Назва підприємства
                </label>

                <div className="mt-2.5">
                  <input
                    id="companyName"
                    {...register("companyName")}
                    type="text"
                    autoComplete="organization"
                    aria-invalid={!!errors.companyName}
                    aria-describedby={
                      errors.companyName ? "companyName-error" : undefined
                    }
                    className={inputClassName}
                  />

                  {errors.companyName && (
                    <p id="companyName-error" className={errorClassName}>
                      {errors.companyName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* EMAIL */}

              <div className="sm:col-span-2">
                <label htmlFor="email" className={labelClassName}>
                  Електронна пошта
                </label>

                <div className="mt-2.5">
                  <input
                    id="email"
                    {...register("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="email@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClassName}
                  />

                  {errors.email && (
                    <p id="email-error" className={errorClassName}>
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* MESSAGE */}

              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelClassName}>
                  Коментар
                </label>

                <div className="mt-2.5">
                  <textarea
                    id="message"
                    {...register("message")}
                    rows={4}
                    placeholder="Розкажіть детальніше про ваш об'єкт та потреби в утепленні."
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={inputClassName}
                  />

                  {errors.message && (
                    <p id="message-error" className={errorClassName}>
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-500">
              * Обов&apos;язкові поля
            </p>

            {/* SUBMIT BUTTON */}

            <div className="mt-5">
              <button
                type="submit"
                disabled={status === "sending"}
                aria-disabled={status === "sending"}
                className="block w-full rounded-md bg-(--blue) px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-(--hover-blue) focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--hover-blue) disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending"
                  ? "Надсилання..."
                  : businessContact.buttonText}
              </button>
            </div>

            {/* FORM STATUS */}

            <div
              id="contact-status"
              className="mt-4 text-center text-xs"
              aria-live="polite"
              aria-atomic="true"
            >
              {status === "success" && (
                <p className="text-green-700">
                  Дякуємо! Вашу заявку надіслано. Ми зв&apos;яжемося з вами
                  найближчим часом.
                </p>
              )}

              {status === "error" && (
                <p className="text-red-600">
                  Помилка відправки. Спробуйте ще раз або зателефонуйте нам.
                </p>
              )}
            </div>

            {/* PRIVACY POLICY */}

            <p className="mt-4 text-center text-sm/6 text-gray-500">
              Надсилаючи заявку, я погоджуюся з умовами{" "}
              <a
                href="#"
                className="whitespace-nowrap font-semibold text-(--blue) underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-(--hover-blue)"
              >
                політики конфіденційності
              </a>
              .
            </p>
          </form>

          {/* CONTACT INFORMATION */}

          <aside
            className="lg:mt-6 lg:w-80 lg:flex-none"
            aria-label="Контактна інформація"
          >
            <Image
              src="/f.svg"
              alt="Foamix"
              width={180}
              height={40}
              className="h-12 w-auto"
            />

            <div className="mt-10">
              <div className="text-lg/8 font-semibold text-gray-900">
                <p>{businessContact.asideText}</p>
              </div>

              <div className="mt-8">
                <div className="flex items-start gap-x-5">
                  <Image
                    width={96}
                    height={96}
                    alt="Представник Foamix"
                    src="/avatar.webp"
                    className="size-14 flex-none rounded-full object-cover ring-1 ring-gray-200"
                  />

                  <div>
                    <div className="space-y-1">
                      <a
                        href="tel:+380770120077"
                        className="flex items-center gap-2 text-base font-semibold text-gray-900 transition hover:text-(--blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--hover-blue)"
                      >
                        <span>+38 077 0120 077</span>
                      </a>

                      <a
                        href="mailto:Foamix2025@gmail.com"
                        className="flex items-center gap-2 text-sm text-gray-600 transition hover:text-(--blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--hover-blue)"
                      >
                        <span className="break-all">Foamix2025@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
