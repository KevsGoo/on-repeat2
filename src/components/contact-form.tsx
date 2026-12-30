"use client";

import { useState } from "react";
import { Modal, Button, Input } from "glisse";
import { supabase } from "@/lib/supabase";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const labelClass =
  "or-mono mb-1 block text-[12px] uppercase leading-[1.2] tracking-[0.36px] text-[var(--or-paper-cream)]/80";

export function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_submissions").insert([
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" });
        onClose();
      }, 2200);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Hubo un error al enviar el formulario. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title="Hablemos"
      size="lg"
      data-theme="dark"
    >
      {submitted ? (
        <div className="py-12 text-center" role="status">
          <h3 className="or-editorial text-[2.2rem] leading-[1.05]">Gracias</h3>
          <p className="or-saans mt-3 text-[0.9rem] leading-[1.6] text-[var(--or-paper-cream)]/70">
            Te escribimos pronto.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className={labelClass} htmlFor="contact-first">
              Nombre *
            </label>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Input
                id="contact-first"
                required
                placeholder="Nombre"
                value={formData.firstName}
                onValueChange={(value) => setFormData({ ...formData, firstName: value })}
                style={{ maxWidth: "100%" }}
              />
              <Input
                required
                placeholder="Apellido"
                aria-label="Apellido"
                value={formData.lastName}
                onValueChange={(value) => setFormData({ ...formData, lastName: value })}
                style={{ maxWidth: "100%" }}
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-email">
              Correo *
            </label>
            <Input
              id="contact-email"
              type="email"
              required
              placeholder="tu@correo.com"
              value={formData.email}
              onValueChange={(value) => setFormData({ ...formData, email: value })}
              style={{ maxWidth: "100%" }}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-subject">
              Asunto *
            </label>
            <Input
              id="contact-subject"
              required
              placeholder="¿En qué podemos ayudar?"
              value={formData.subject}
              onValueChange={(value) => setFormData({ ...formData, subject: value })}
              style={{ maxWidth: "100%" }}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-message">
              Mensaje *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              placeholder="Cuéntanos del proyecto..."
              value={formData.message}
              onChange={(event) => setFormData({ ...formData, message: event.target.value })}
              className="w-full resize-none rounded-none border-0 border-b border-[var(--or-paper-cream)]/40 bg-transparent px-0 py-[11px] text-[20px] leading-[1.2] text-[var(--or-paper-cream)] placeholder:text-[var(--or-paper-cream)]/30 focus:border-[var(--or-paper-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--or-paper-cream)]"
            />
          </div>

          <Button
            type="submit"
            variant="filled"
            tint="#e8dcc0"
            loading={isSubmitting}
            className="or-glisse mt-4"
            style={{ color: "var(--or-gallery-black)" }}
          >
            Enviar mensaje
          </Button>
        </form>
      )}

      <a
        href="mailto:onrepeattco@gmail.com"
        className="or-editorial mt-14 inline-block text-[clamp(1.55rem,3.2vw,2.5rem)] leading-[1.1] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--or-paper-cream)]"
      >
        onrepeattco@gmail.com
      </a>
    </Modal>
  );
}
