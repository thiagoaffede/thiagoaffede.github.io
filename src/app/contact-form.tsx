"use client";

import { useState, FormEvent } from "react";

// Clave pública de Web3Forms (está pensada para ir en el frontend). Vacía = se usa FormSubmit.
const WEB3FORMS_KEY = "1520eb37-acb5-4a80-a9dd-6dab9f17bae5";

type FormState = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full px-4 py-3 rounded-none bg-card border border-line text-ink text-base placeholder-muted/70 outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = "Nuevo mensaje desde el portfolio";
    let endpoint = "https://formsubmit.co/ajax/thiagoaffede@hotmail.com";
    if (WEB3FORMS_KEY) {
      endpoint = "https://api.web3forms.com/submit";
      data.append("access_key", WEB3FORMS_KEY);
      data.append("subject", subject);
      data.append("from_name", "Portfolio");
      data.set("botcheck", (data.get("_honey") as string) || "");
      data.delete("_honey");
    } else {
      data.append("_captcha", "false");
      data.append("_subject", subject);
    }

    // Si el servicio no responde en 15 s cortamos y mostramos el error
    // en vez de dejar el botón en "Enviando..." indefinidamente.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFormState("sent");
      form.reset();
      setTimeout(() => setFormState("idle"), 5000);
    } catch {
      setFormState("error");
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Tu nombre"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="tu@email.com"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-muted mb-2">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Contame de qué se trata..."
          className={`${inputClass} resize-y`}
        />
      </div>
      {/* Honeypot anti-spam: invisible para personas y lectores de pantalla */}
      <input
        type="text"
        name="_honey"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button
        type="submit"
        disabled={formState === "sending"}
        className="w-full py-4 bg-ink hover:bg-accent disabled:opacity-60 text-white text-sm font-semibold transition-colors duration-300 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {formState === "sending" ? (
          <>
            <span
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
              aria-hidden="true"
            />
            Enviando...
          </>
        ) : (
          "Enviar mensaje →"
        )}
      </button>
      <p role="status" aria-live="polite" className="text-sm text-center min-h-5">
        {formState === "sent" && (
          <span className="text-emerald-700">¡Mensaje enviado! Te respondo a la brevedad.</span>
        )}
        {formState === "error" && (
          <span className="text-red-700">
            No se pudo enviar el mensaje. Probá de nuevo o escribime por LinkedIn.
          </span>
        )}
      </p>
    </form>
  );
}
