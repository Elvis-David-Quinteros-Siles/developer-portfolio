import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
  Timer,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { Parallax, ParallaxGlow } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_PREFILL_EVENT,
  CONTACT_PREFILL_KEY,
  type ContactPrefill,
} from "@/features/assistant/contactPrefill";
import { useContactMutation, useProfile } from "@/hooks/usePortfolioData";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { ApiError } from "@/lib/api";

type ValidationMessages = Messages["contact"]["validation"];

/** Esquema del formulario con los mensajes de validación del idioma activo. */
function createContactSchema(m: ValidationMessages) {
  return z.object({
    name: z.string().trim().min(2, m.nameMin).max(120, m.nameMax),
    email: z.email(m.email),
    subject: z.string().trim().min(3, m.subjectMin).max(200, m.subjectMax),
    message: z.string().trim().min(10, m.messageMin).max(5000, m.messageMax),
    /** Honeypot: campo invisible para humanos; si llega relleno, es un bot. */
    website: z.string().max(0, "").optional(),
  });
}

/** Un esquema por catálogo de mensajes (es decir, por idioma). */
const schemaCache = new WeakMap<ValidationMessages, ReturnType<typeof createContactSchema>>();
function contactSchemaFor(m: ValidationMessages) {
  let schema = schemaCache.get(m);
  if (!schema) {
    schema = createContactSchema(m);
    schemaCache.set(m, schema);
  }
  return schema;
}

type ContactForm = z.infer<ReturnType<typeof createContactSchema>>;

interface ContactProps {
  /**
   * Preparado para ReCaptcha: si se provee, se obtiene un token antes de
   * enviar y viaja como `recaptcha_token` (Django lo verifica si está
   * configurado — CONTRACTS.md §6).
   */
  getRecaptchaToken?: () => Promise<string>;
}

export function Contact({ getRecaptchaToken }: ContactProps) {
  const { t } = useI18n();
  const m = t.contact;
  const { data: profile } = useProfile();
  const mutation = useContactMutation();
  const [botTrapped, setBotTrapped] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchemaFor(m.validation)),
    // Valida al salir de cada campo (no en cada tecla ni solo al enviar)
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  // «Hablar sobre este puesto» desde el asistente: asunto y mensaje listos,
  // el visitante solo añade su nombre y email
  useEffect(() => {
    const apply = (prefill: ContactPrefill) => {
      setValue("subject", prefill.subject);
      setValue("message", prefill.message);
      window.setTimeout(() => setFocus("name"), 600);
    };
    const stored = sessionStorage.getItem(CONTACT_PREFILL_KEY);
    if (stored) {
      sessionStorage.removeItem(CONTACT_PREFILL_KEY);
      try {
        apply(JSON.parse(stored) as ContactPrefill);
      } catch {
        // dato corrupto: se ignora
      }
    }
    const onPrefill = (e: Event) => apply((e as CustomEvent<ContactPrefill>).detail);
    window.addEventListener(CONTACT_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CONTACT_PREFILL_EVENT, onPrefill);
  }, [setValue, setFocus]);

  const onSubmit = handleSubmit(async (values) => {
    // Honeypot relleno: se simula éxito sin tocar la API
    if (values.website) {
      setBotTrapped(true);
      return;
    }
    const recaptcha_token = getRecaptchaToken ? await getRecaptchaToken() : undefined;
    await mutation
      .mutateAsync({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        ...(recaptcha_token ? { recaptcha_token } : {}),
      })
      .then(() => reset())
      .catch(() => {
        // el estado de error lo gestiona la mutación
      });
  });

  const isRateLimited = mutation.error instanceof ApiError && mutation.error.status === 429;
  const sending = isSubmitting || mutation.isPending;
  const success = mutation.isSuccess || botTrapped;

  return (
    <section
      id="contact"
      aria-label={m.ariaLabel}
      className="relative scroll-mt-20 overflow-hidden bg-surface/30"
    >
      <ParallaxGlow tone="accent2" className="bottom-0 left-1/2 -translate-x-1/2" speed={0.35} />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow={m.eyebrow}
          title={m.title}
          description={m.description}
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-6">
              <p className="leading-relaxed text-muted">{m.intro}</p>
              <div className="rounded-xl2 border border-line bg-surface/60 p-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  <Mail className="size-3.5 text-accent" aria-hidden="true" />
                  {m.emailLabel}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display mt-3 block break-all text-[1.7rem] leading-tight text-ink transition-colors hover:text-accent sm:text-3xl"
                >
                  {profile.email}
                </a>
                <Button variant="outline" size="sm" className="mt-4" onClick={copyEmail}>
                  {copied ? (
                    <Check aria-hidden="true" className="text-success" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  <span aria-live="polite">{copied ? m.copied : m.copyEmail}</span>
                </Button>
              </div>
              <p className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                {profile.location} · {m.remoteFriendly}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Parallax speed={-0.06}>
              <Card>
                <CardContent className="p-6 sm:p-8">
                  {success ? (
                    <div
                      role="status"
                      className="flex flex-col items-center gap-3 py-10 text-center"
                    >
                      <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
                      <h3 className="text-lg font-semibold text-ink">{m.success.title}</h3>
                      <p className="max-w-sm text-sm text-muted">
                        {m.success.body}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          mutation.reset();
                          setBotTrapped(false);
                        }}
                      >
                        {m.success.sendAnother}
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => void onSubmit(e)} noValidate>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="contact-name">{m.fields.name.label}</Label>
                          <Input
                            id="contact-name"
                            autoComplete="name"
                            placeholder={m.fields.name.placeholder}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "contact-name-error" : undefined}
                            {...register("name")}
                          />
                          {errors.name && (
                            <p
                              id="contact-name-error"
                              role="alert"
                              className="mt-1.5 text-xs text-danger"
                            >
                              {errors.name.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="contact-email">{m.fields.email.label}</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            autoComplete="email"
                            placeholder={m.fields.email.placeholder}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "contact-email-error" : undefined}
                            {...register("email")}
                          />
                          {errors.email && (
                            <p
                              id="contact-email-error"
                              role="alert"
                              className="mt-1.5 text-xs text-danger"
                            >
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-5">
                        <Label htmlFor="contact-subject">{m.fields.subject.label}</Label>
                        <Input
                          id="contact-subject"
                          placeholder={m.fields.subject.placeholder}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                          {...register("subject")}
                        />
                        {errors.subject && (
                          <p
                            id="contact-subject-error"
                            role="alert"
                            className="mt-1.5 text-xs text-danger"
                          >
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      <div className="mt-5">
                        <Label htmlFor="contact-message">{m.fields.message.label}</Label>
                        <Textarea
                          id="contact-message"
                          placeholder={m.fields.message.placeholder}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "contact-message-error" : undefined}
                          {...register("message")}
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="mt-1.5 text-xs text-danger"
                          >
                            {errors.message.message}
                          </p>
                        )}
                      </div>

                      {/* Honeypot: oculto para humanos, irresistible para bots */}
                      <div className="sr-only" aria-hidden="true">
                        <label htmlFor="contact-website">{m.fields.honeypot}</label>
                        <input
                          id="contact-website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          {...register("website")}
                        />
                      </div>

                      {mutation.isError && (
                        <div
                          role="alert"
                          className="mt-5 flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger/10 p-3.5 text-sm text-danger"
                        >
                          {isRateLimited ? (
                            <>
                              <Timer className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                              <span>{m.errors.rateLimited}</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle
                                className="mt-0.5 size-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{m.errors.generic(profile.email)}</span>
                            </>
                          )}
                        </div>
                      )}

                      <Button type="submit" size="lg" className="mt-6 w-full" disabled={sending}>
                        {sending ? (
                          <>
                            <Loader2 className="animate-spin" aria-hidden="true" />
                            {m.sending}
                          </>
                        ) : (
                          <>
                            <Send aria-hidden="true" />
                            {m.submit}
                          </>
                        )}
                      </Button>
                      <p className="mt-3 text-center text-xs text-faint">{m.privacyNote}</p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
