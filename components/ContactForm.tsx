'use client';

import { useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    // Mock: in der echten Implementierung geht das an einen Mail-Endpoint.
    setTimeout(() => setStatus('success'), 700);
  }

  if (status === 'success') {
    return (
      <div className="border border-sage/40 bg-wool-warm p-10 text-center">
        <p className="serif-display text-2xl text-sage">Vielen Dank.</p>
        <p className="mt-3 font-sans text-sm text-ink/70">
          Ihre Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von zwei Werktagen.
        </p>
        <p className="mt-6 text-xs uppercase tracking-wider2 text-ink/40">
          (Mockup — kein echter Mailversand verbunden)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Telefon" name="phone" type="tel" />
      </div>
      <Field label="E-Mail" name="email" type="email" required />
      <Field label="Art des Möbels oder Anliegens" name="topic" placeholder="z. B. Biedermeier-Sessel restaurieren" />
      <TextArea label="Ihre Nachricht" name="message" rows={6} required />
      <div className="flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 md:flex-row md:items-center">
        <p className="max-w-md font-sans text-xs text-ink/55">
          Mit Absenden stimmen Sie zu, dass wir Ihre Angaben zur Beantwortung Ihrer Anfrage verwenden. Details siehe
          Datenschutzerklärung.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary disabled:opacity-60"
        >
          {status === 'submitting' ? 'Wird gesendet…' : 'Anfrage senden'} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow block">{label}{required && <span className="text-brass"> *</span>}</span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 block w-full border-b border-ink/25 bg-transparent px-0 py-3 font-sans text-base text-ink placeholder:text-ink/35 transition-colors focus:border-sage focus:outline-none"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  rows = 5,
  required,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow block">{label}{required && <span className="text-brass"> *</span>}</span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        className="mt-2 block w-full resize-y border-b border-ink/25 bg-transparent px-0 py-3 font-sans text-base text-ink placeholder:text-ink/35 transition-colors focus:border-sage focus:outline-none"
      />
    </label>
  );
}
