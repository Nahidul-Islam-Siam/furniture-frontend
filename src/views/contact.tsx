"use client";

import { useState } from "react";
import { FooterPromotions } from "../components/grid/FooterPromotions";
import { toast } from "sonner";
import { CheckCircle2, Phone, MessageCircle, Loader2 } from "lucide-react";
import { useAddContactMutation } from "@/redux/service/contactApi/contactApi";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [addContact, { isLoading }] = useAddContactMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await addContact({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: "Unique Engineering Customer Inquiry",
        message: message.trim(),
      }).unwrap();

      setIsSubmitted(true);
      toast.success(
        "Thanks for contacting Unique Engineering & Furniture. We will get back to you as soon as possible."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      toast.error(
        err?.data?.message || "Failed to submit message. Please try again."
      );
    }
  };

  return (
    <div className="w-full bg-white font-sans text-neutral-900">
      {/* 1. Rich Text Section: Get in touch */}
      <section className="pt-16 pb-12 border-b border-neutral-100">
        <div className="max-w-[750px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-5">
            Get in touch
          </h2>
          <div className="text-base sm:text-lg text-neutral-700 leading-relaxed space-y-3 font-normal">
            <p>
              Email us:&nbsp;
              <a
                href="mailto:info@uniqueengineeringbd.com"
                className="underline hover:text-black transition-colors"
              >
                info@uniqueengineeringbd.com
              </a>
            </p>
            <p>
              Call us:&nbsp;
              <a
                href="tel:01981810265"
                className="underline hover:text-black transition-colors font-medium"
              >
                01981-810265
              </a>
            </p>
            <p className="text-sm text-neutral-500 pt-1">
              WhatsApp: +880 1993-041239 | Hotline: +880 1981-810265 (9:00 AM - 9:00 PM)
            </p>
          </div>
        </div>
      </section>

      {/* 2. Rich Text Section: Unique Engineering & Furniture */}
      <section className="py-14 border-b border-neutral-100">
        <div className="max-w-[750px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-neutral-900 tracking-tight mb-5">
            Unique Engineering &amp; Furniture
          </h2>
          <div className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal space-y-2">
            <p className="font-medium text-neutral-900">
              Unique Engineering &amp; CNC Laser Cutting
            </p>
            <p className="text-sm text-neutral-600 max-w-lg mx-auto">
              Precision CNC laser cutting &amp; custom metal engineering • 100% quality guarantee with custom dimensions • Factory-direct production delivered nationwide across all 64 districts.
            </p>
            <p className="text-sm text-neutral-500 pt-1">
              Facebook:&nbsp;
              <a
                href="https://www.facebook.com/uniqueengineeringfurniture"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium hover:text-black transition-colors"
              >
                facebook.com/uniqueengineeringfurniture
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Form Section: Contact us */}
      <section className="py-16">
        <div className="max-w-[750px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight text-center">
              Contact us
            </h2>
          </div>

          {isSubmitted ? (
            <div className="p-8 rounded-xl bg-neutral-50 border border-neutral-200 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-neutral-900">
                Message Sent
              </h3>
              <p className="text-neutral-600 text-sm max-w-md mx-auto">
                Thanks for contacting us. We’ll get back to you as soon as
                possible.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-2 px-6 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email 2-column Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="ContactFormName"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="ContactFormName"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ContactFormEmail"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="ContactFormEmail"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="ContactFormMessage"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="ContactFormMessage"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your requirements or custom dimensions..."
                  className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors resize-y"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-black text-white text-xs font-bold tracking-widest uppercase transition-all active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed shadow-sm cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    "Send"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 4. Footer Promotions */}
      <FooterPromotions />
    </div>
  );
}
