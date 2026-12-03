"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  Truck,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Check,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useToast } from "@/components/Toast";
import { siteConfig } from "@/lib/config";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Showroom",
    lines: [
      siteConfig.address.street,
      `${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`,
    ],
    link: "https://maps.google.com",
    linkText: "Get directions",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [siteConfig.contact.phone],
    link: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
    linkText: "Call showroom",
  },
  {
    icon: Mail,
    title: "Email",
    lines: [siteConfig.contact.email],
    link: `mailto:${siteConfig.contact.email}`,
    linkText: "Send email",
  },
  {
    icon: Clock,
    title: "Showroom hours",
    lines: ["Mon–Sat: 10:00 AM – 8:00 PM", "Sunday: 11:00 AM – 6:00 PM"],
    link: null,
    linkText: null,
  },
];

const quickActions = [
  { icon: MessageCircle, label: "Live chat", sublabel: "Available 24/7" },
  { icon: Phone, label: "Callback", sublabel: "Request a call" },
  { icon: Truck, label: "Track order", sublabel: "Check status" },
];

const stats = [
  { value: "<24h", label: "Response time" },
  { value: "4.9", label: "Average rating" },
  { value: "5K+", label: "Messages handled" },
  { value: "98%", label: "Satisfaction" },
];

const subjectOptions = [
  { value: "", label: "Select a topic" },
  { value: "general", label: "General inquiry" },
  { value: "product", label: "Product question" },
  { value: "order", label: "Order status" },
  { value: "design", label: "Design consultation" },
  { value: "feedback", label: "Feedback" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [subjectOpen, setSubjectOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (subjectRef.current && !subjectRef.current.contains(e.target as Node)) {
        setSubjectOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters";
        return undefined;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Please enter a valid email";
        return undefined;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10)
          return "Message must be at least 10 characters";
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    Object.keys(formData).forEach((key) => {
      if (["name", "email", "message"].includes(key)) {
        const error = validateField(
          key,
          formData[key as keyof typeof formData]
        );
        if (error) newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(newErrors).length > 0) {
      showToast("Please fix the errors in the form", "error");
      const firstErrorField = formRef.current?.querySelector(
        '[aria-invalid="true"]'
      ) as HTMLElement;
      firstErrorField?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitted(true);
      showToast(
        "Message sent. Our team will respond within 24 hours.",
        "success"
      );
    } catch {
      showToast("Failed to send message. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-4">
          <Breadcrumbs />
          <div className="pt-4 pb-2 max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--ink)]">
              Get in touch
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] mt-1.5 leading-relaxed">
              Questions about dimensions, finishes, custom upholstery, or showroom visits in Vijayawada.
            </p>
          </div>
        </div>
      </section>

      {/* FORM & SIDEBAR */}
      <section className="py-10 lg:py-14 px-6 lg:px-8 border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[var(--surface)] rounded-2xl p-6 lg:p-8 border border-[var(--border)]">
            <div className="mb-6 pb-5 border-b border-[var(--border)]">
              <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
                Send a message
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                We typically reply within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div
                className="text-center py-10 space-y-4"
                role="status"
                aria-live="polite"
              >
                <CheckCircle
                  className="w-8 h-8 text-[var(--positive)] mx-auto"
                  strokeWidth={1.5}
                />
                <h3 className="text-lg font-medium text-[var(--ink)]">
                  Message received
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto">
                  Thank you for reaching out. A showroom consultant will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                    setTouched({});
                    setErrors({});
                  }}
                  className="h-10 px-4 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-[var(--ink)] mb-1.5"
                    >
                      Full name <span className="text-[var(--negative)]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        placeholder="Priya Sharma"
                        className={`w-full h-11 px-3.5 rounded-lg border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors duration-150 ${
                          errors.name && touched.name
                            ? "border-[var(--negative)] bg-red-50/40"
                            : "border-[var(--border-strong)] bg-[var(--bg)] focus:border-[var(--ink)]"
                        }`}
                      />
                      {errors.name && touched.name && (
                        <AlertCircle
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--negative)]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {errors.name && touched.name && (
                      <p
                        id="name-error"
                        className="mt-1.5 text-xs text-[var(--negative)]"
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-[var(--ink)] mb-1.5"
                    >
                      Email address{" "}
                      <span className="text-[var(--negative)]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        placeholder="name@example.com"
                        className={`w-full h-11 px-3.5 rounded-lg border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none transition-colors duration-150 ${
                          errors.email && touched.email
                            ? "border-[var(--negative)] bg-red-50/40"
                            : "border-[var(--border-strong)] bg-[var(--bg)] focus:border-[var(--ink)]"
                        }`}
                      />
                      {errors.email && touched.email && (
                        <AlertCircle
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--negative)]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    {errors.email && touched.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 text-xs text-[var(--negative)]"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-[var(--ink)] mb-1.5"
                    >
                      Phone{" "}
                      <span className="text-[var(--ink-muted)] font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-3.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] focus:border-[var(--ink)] focus:outline-none text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors duration-150"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject-trigger"
                      className="block text-xs font-medium text-[var(--ink)] mb-1.5"
                    >
                      Subject
                    </label>
                    <div className="relative" ref={subjectRef}>
                      <button
                        id="subject-trigger"
                        type="button"
                        onClick={() => setSubjectOpen((prev) => !prev)}
                        aria-haspopup="listbox"
                        aria-expanded={subjectOpen}
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] focus:border-[var(--ink)] focus:outline-none text-sm flex items-center justify-between transition-colors duration-150"
                      >
                        <span
                          className={
                            formData.subject
                              ? "text-[var(--ink)]"
                              : "text-[var(--ink-muted)]"
                          }
                        >
                          {subjectOptions.find(
                            (o) => o.value === formData.subject
                          )?.label || "Select a topic"}
                        </span>
                        <ChevronDown
                          className="w-4 h-4 text-[var(--ink-muted)] shrink-0"
                          strokeWidth={1.5}
                        />
                      </button>

                      {subjectOpen && (
                        <div
                          role="listbox"
                          className="absolute top-full left-0 right-0 mt-1.5 bg-[var(--surface)] border border-[var(--border-strong)] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-1.5 z-30"
                        >
                          {subjectOptions.map((option) => (
                            <button
                              key={option.value || "empty"}
                              type="button"
                              role="option"
                              aria-selected={formData.subject === option.value}
                              onClick={() => {
                                setFormData((prev) => ({
                                  ...prev,
                                  subject: option.value,
                                }));
                                setSubjectOpen(false);
                              }}
                              className={`w-full h-9 px-3 rounded-lg text-left text-sm flex items-center justify-between transition-colors duration-150 ${
                                formData.subject === option.value
                                  ? "bg-[var(--surface-raised)] text-[var(--ink)] font-medium"
                                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-raised)]/60 hover:text-[var(--ink)]"
                              }`}
                            >
                              <span>{option.label}</span>
                              {formData.subject === option.value && (
                                <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-[var(--ink)] mb-1.5"
                  >
                    Message <span className="text-[var(--negative)]">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : "message-hint"
                      }
                      rows={5}
                      placeholder="Write your message"
                      className={`w-full p-3.5 rounded-lg border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] resize-none focus:outline-none transition-colors duration-150 ${
                        errors.message && touched.message
                          ? "border-[var(--negative)] bg-red-50/40"
                          : "border-[var(--border-strong)] bg-[var(--bg)] focus:border-[var(--ink)]"
                      }`}
                    />
                    {errors.message && touched.message && (
                      <AlertCircle
                        className="absolute right-3 top-3.5 w-4 h-4 text-[var(--negative)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {errors.message && touched.message ? (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-[var(--negative)]"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  ) : (
                    <p
                      id="message-hint"
                      className="mt-1.5 text-xs text-[var(--ink-muted)]"
                    >
                      Minimum 10 characters
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 px-5 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border)] divide-y divide-[var(--border)]">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="p-5 flex items-start gap-3.5">
                    <Icon
                      className="w-4 h-4 text-[var(--ink-muted)] mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-[var(--ink)] mb-1">
                        {info.title}
                      </h3>
                      {info.lines.map((line, i) => (
                        <p
                          key={i}
                          className="text-sm text-[var(--ink-secondary)] tabular-nums"
                        >
                          {line}
                        </p>
                      ))}
                      {info.link && (
                        <a
                          href={info.link}
                          className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors duration-150"
                        >
                          {info.linkText}
                          <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-[var(--surface-dark)] text-[var(--ink-on-dark)] rounded-2xl p-5 border border-[var(--border-dark)]">
              <h3 className="text-sm font-medium mb-3">Quick actions</h3>
              <div className="grid grid-cols-3 gap-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      type="button"
                      className="flex flex-col items-start gap-1.5 p-3 rounded-lg bg-[var(--surface-dark-raised)] border border-[var(--border-dark)] hover:border-white/25 transition-colors duration-150 text-left"
                    >
                      <Icon
                        className="w-4 h-4 text-[var(--ink-on-dark-muted)]"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs font-medium text-[var(--ink-on-dark)]">
                        {action.label}
                      </span>
                      <span className="text-[11px] text-[var(--ink-on-dark-muted)]">
                        {action.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWROOM SECTION */}
      <section className="py-16 px-6 lg:px-8 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface-raised)]">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85"
                alt="SS Furniture Showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[var(--accent)]">
              MG Road, Vijayawada
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)]">
              Experience our furniture in person
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Visit our showroom to test seating depth, compare solid timber finishes in daylight, and review fabric swatches with our consultants.
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ink)]">
              {[
                "Full living, dining, and bedroom floor displays",
                "Room-scale layout advice from consultants",
                "Wood, leather, and linen swatches on hand",
                "Complimentary coffee during your visit",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle
                    className="w-4 h-4 text-[var(--accent)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/products"
                className="h-10 px-4 inline-flex items-center gap-2 bg-[var(--ink)] text-[var(--surface)] text-sm font-medium rounded-lg hover:bg-[var(--ink)]/90 transition-colors duration-150"
              >
                Browse collection
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="py-12 px-6 lg:px-8 bg-[var(--surface-dark)] text-[var(--ink-on-dark)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-3xl font-medium text-[var(--ink-on-dark)] tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--ink-on-dark-muted)] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
