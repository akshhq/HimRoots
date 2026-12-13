import { useState, useEffect, useRef } from "react";
import {
  Envelope as Mail,
  Phone,
  MapPin,
  Clock,
  PaperPlaneTilt as Send,
  CheckCircle as CheckCircle2,
  ChatCircleText as MessageSquare,
  WarningCircle as AlertCircle,
  Question as HelpCircle,
} from "@phosphor-icons/react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Button } from "@/components/ui/Button";
import { apiFetch } from "@/lib/api";
import { SEO } from "@/components/common/SEO";

const CATEGORIES = [
  "Order Support",
  "Payment Issue",
  "Delivery Issue",
  "Return/Refund",
  "Product Query",
  "General Enquiry",
  "Other",
] as const;

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    orderId: "",
    category: "General Enquiry" as string,
    message: "",
    honeypot: "", // hidden spam trap
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errorMessage) {
      errorSummaryRef.current?.focus();
    }
  }, [errorMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic frontend checks
    if (!formState.name.trim() || formState.name.trim().length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setErrorMessage("Please provide a valid email address.");
      return;
    }
    if (!formState.message.trim() || formState.message.trim().length < 5) {
      setErrorMessage("Please enter a message of at least 5 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await apiFetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim() || undefined,
          orderId: formState.orderId.trim() || undefined,
          category: formState.category,
          message: formState.message.trim(),
          honeypot: formState.honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit inquiry. Please try again.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Contact form error:", err);
      setErrorMessage(err.message || "An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Himroots Wellness",
    description: "Get in touch with Himroots Wellness customer care and botanical guidance team.",
    url: "https://himroots.in/contact",
  };

  return (
    <>
      <SEO
        title="Contact Himroots Wellness | Customer Care & Inquiries"
        description="Get in touch with Himroots Wellness for customer support, order assistance, and wholesale inquiries. Based in Dharamshala, Himachal Pradesh."
        canonical="/contact"
        structuredData={contactSchema}
      />
      <div className="py-10 sm:py-16 md:py-20 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Asymmetric Left-Aligned Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14 max-w-6xl mx-auto border-b border-white/[0.08] pb-7 text-left">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-white leading-[1.04]">
              Connect with Himroots
            </h1>
          </div>
          <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed max-w-[46ch]">
            Questions about an order, payment, delivery, returns, or botanical dosage? Our Himachal Pradesh customer care team is ready to assist.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start max-w-6xl mx-auto">
          {/* Left Column: Official Support Channels & Guidance */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <h2 className="text-2xl font-serif font-bold text-white mb-1.5">
                Official Support Channels
              </h2>
              <p className="text-sm text-[#c7baa9] leading-relaxed">
                Direct lines to our Himachal Pradesh care team.
              </p>
            </div>

            <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl divide-y divide-white/[0.08]">
              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--color-primary-light)] mb-1">
                    Email support
                  </div>
                  <div className="flex flex-col gap-0.5 text-sm font-medium text-[#ebe3d7]">
                    <a href="mailto:customercare@himroots.in" className="hover:text-[var(--color-primary)] transition-colors break-words">
                      customercare@himroots.in
                    </a>
                    <a href="mailto:orders@himroots.in" className="text-xs text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors break-words">
                      orders@himroots.in (Order tracking)
                    </a>
                  </div>
                  <p className="text-xs text-[#b2a290] mt-1">Typical response within 24 business hours</p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--color-primary-light)] mb-1">
                    Phone &amp; WhatsApp helpline
                  </div>
                  <div className="text-sm font-medium text-[#ebe3d7]">
                    <a href="tel:+919871520888" className="hover:text-[var(--color-primary)] transition-colors tabular-nums">
                      +91 98715 20888
                    </a>
                  </div>
                  <p className="text-xs text-[#b2a290] mt-1">Direct support for orders, payments &amp; consultations</p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--color-primary-light)] mb-1">
                    Himalayan sourcing &amp; dispatch
                  </div>
                  <div className="text-sm font-medium text-[#e4dcd1] leading-relaxed">
                    Himroots Wellness Hub, Solan / Shimla,<br />
                    Himachal Pradesh, India — 171001
                  </div>
                  <p className="text-xs text-[#b2a290] mt-1">Cold-foraged harvesting &amp; small-batch formulation</p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--color-primary-light)] mb-1">
                    Operating hours
                  </div>
                  <div className="text-sm font-medium text-[#e4dcd1]">
                    Monday – Saturday: 9:00 AM – 7:00 PM IST
                  </div>
                  <p className="text-xs text-[#b2a290] mt-1">Sundays reserved for botanical foraging and rest</p>
                </div>
              </div>

              <div className="p-4 sm:p-5 flex items-start gap-3.5">
                <InstagramIcon className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--color-primary-light)] mb-1">
                    Official Instagram
                  </div>
                  <a
                    href="https://www.instagram.com/himroots.wellness/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-white hover:text-[var(--color-primary)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>@himroots.wellness</span>
                  </a>
                  <p className="text-xs text-[#c7baa9] mt-1">High-altitude harvest stories &amp; customer reviews</p>
                </div>
              </div>
            </div>

            {/* Support Scope Guide */}
            <div className="bg-black/40 border border-[var(--color-border)] rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-[var(--color-primary-light)]">
                <HelpCircle className="w-4 h-4" aria-hidden="true" /> Support assistance scope
              </div>
              <ul className="text-xs text-[#c7baa9] space-y-1.5 list-disc list-inside">
                <li><strong className="text-white">Orders:</strong> Tracking status, order confirmation &amp; dispatch</li>
                <li><strong className="text-white">Payments:</strong> Razorpay verification &amp; billing queries</li>
                <li><strong className="text-white">Delivery:</strong> Courier coordination &amp; transit updates</li>
                <li><strong className="text-white">Returns &amp; Refunds:</strong> Review requests for transit damage or packaging issues</li>
                <li><strong className="text-white">Product Questions:</strong> Dosage, botanical ingredients &amp; benefits</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-5 sm:p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--color-border)]">
              <MessageSquare className="w-6 h-6 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Send Us a Direct Message</h2>
                <p className="text-xs text-[#b2a290]">Our customer care team will review your inquiry and reply via email.</p>
              </div>
            </div>

            {errorMessage && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                className="mb-6 p-4 rounded-lg bg-red-950/40 border border-red-500/50 flex items-start gap-3 text-red-200"
              >
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 text-sm">{errorMessage}</div>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="text-red-300 hover:text-white text-xs font-bold uppercase px-2 py-1"
                >
                  Dismiss
                </button>
              </div>
            )}

            {isSubmitted ? (
              <div role="status" className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Inquiry Received</h3>
                <p className="text-sm text-[#e4dcd1] max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you for reaching out to Himroots. Your inquiry has been logged and dispatched to our customer care team.
                  We will reply to <strong>{formState.email}</strong> promptly.
                </p>
                <Button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormState({
                      name: "",
                      email: "",
                      phone: "",
                      orderId: "",
                      category: "General Enquiry",
                      message: "",
                      honeypot: "",
                    });
                  }}
                  variant="outline"
                  size="sm"
                  className="border-[var(--color-border-gold)] text-white uppercase text-xs tracking-wider"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot field */}
                <input
                  type="text"
                  name="website_source_ref"
                  aria-hidden="true"
                  value={formState.honeypot}
                  onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                  style={{ display: "none", position: "absolute", left: "-9999px" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white placeholder-[#8f8171] px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="your.email@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white placeholder-[#8f8171] px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                      Contact phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 Mobile number"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white placeholder-[#8f8171] px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-orderId" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                      Order reference ID (optional)
                    </label>
                    <input
                      id="contact-orderId"
                      type="text"
                      placeholder="e.g. HM-20260924-0001"
                      value={formState.orderId}
                      onChange={(e) => setFormState({ ...formState, orderId: e.target.value })}
                      className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white placeholder-[#8f8171] px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-category" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                    Inquiry category *
                  </label>
                  <select
                    id="contact-category"
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#e4dcd1] mb-2">
                    Message details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="How can we assist you with your order, payment, delivery, or botanical product questions?"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-white placeholder-[#8f8171] px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-gold-gradient text-black font-bold uppercase tracking-widest text-xs py-4 shadow-lg hover:opacity-95 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      Sending Message...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" /> Send Direct Message
                    </span>
                  )}
                </Button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
    </>
  );
}
