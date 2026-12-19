"use client";

import type { Locale } from "@/types/common";

export function MediaInquiry({ locale, email }: { locale: Locale; email: string }) {
  const es = locale === "es";
  const options = es
    ? ["Documentación y guiones", "Web y archivo de club", "Patrocinio"]
    : ["Research and scripts", "Club website and archive", "Sponsorship"];
  return (
    <form
      className="space-y-4 print:hidden"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = event.currentTarget.elements;
        const service = fields.namedItem("service");
        const brief = fields.namedItem("brief");
        if (!(service instanceof HTMLSelectElement) || !(brief instanceof HTMLTextAreaElement)) return;
        const subject = encodeURIComponent(`Primer Down — ${service.value}`);
        const body = encodeURIComponent(brief.value.trim());
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      }}
    >
      <label className="block">
        {es ? "¿Qué necesitas?" : "What do you need?"}
        <select id="service" className="mt-2 block w-full border border-line bg-ink p-3 text-paper">
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label className="block">
        {es ? "Proyecto, formato y fecha prevista" : "Project, format and deadline"}
        <textarea required maxLength={400} id="brief" rows={3} className="mt-2 block w-full border border-line bg-ink p-3 text-paper" />
      </label>
      <p className="text-sm text-muted">
        {es ? "Se abrirá tu aplicación de correo para que revises y envíes la consulta." : "Your email app will open so you can review and send your enquiry."}
      </p>
      <button className="bg-accent-strong px-4 py-3 font-bold text-white hover:underline" type="submit">
        {es ? "Preparar correo" : "Prepare email"}
      </button>
    </form>
  );
}
