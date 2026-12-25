"use client";

import { useState, type FormEvent } from "react";
import { PixelButton } from "@/components/ui/PixelButton";
import { useGame } from "@/context/GameContext";
import { useContent } from "@/context/ContentContext";

// Formulario "PLAYER 2" del mundo 08 (CLAUDE.md §8):
// - Con NEXT_PUBLIC_FORM_ENDPOINT (p. ej. Formspree) se envía de verdad por POST.
// - Sin él, abre el cliente de correo (mailto:) con el mensaje ya escrito.
// Nunca se muestra "enviado" si el envío no ocurrió.

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || null;

type Status = "idle" | "sending" | "sent" | "error" | "mailto";

const inputCls = "border-[3px] border-black bg-white p-3 text-base text-ink";
const labelCls = "font-pixel text-[9px]";

export function ContactForm() {
  const { profile, nextLevelWorld } = useContent();
  const f = nextLevelWorld.form;
  const g = useGame();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!ENDPOINT) {
      const name = String(data.get("nombre") ?? "");
      const email = String(data.get("correo") ?? "");
      const message = String(data.get("mensaje") ?? "");
      const subject = `${f.mailSubject} · ${name}`;
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${profile.contact.email.address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      g.sfx("click");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
      g.sfx("coin");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex min-w-0 flex-[2_1_460px] flex-col gap-3.5 border-4 border-black bg-cream p-[22px] text-ink"
      style={{ boxShadow: "6px 6px 0 #000" }}
    >
      <p className="m-0 font-pixel text-[11px] text-[#b8322a]">{f.title}</p>
      <div className="flex flex-wrap gap-3.5">
        <div className="flex flex-[1_1_200px] flex-col gap-1.5">
          <label htmlFor="c-nombre" className={labelCls}>
            {f.nameLabel}
          </label>
          <input id="c-nombre" name="nombre" required autoComplete="name" className={inputCls} />
        </div>
        <div className="flex flex-[1_1_200px] flex-col gap-1.5">
          <label htmlFor="c-correo" className={labelCls}>
            {f.emailLabel}
          </label>
          <input id="c-correo" name="correo" type="email" required autoComplete="email" className={inputCls} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-msg" className={labelCls}>
          {f.messageLabel}
        </label>
        <textarea id="c-msg" name="mensaje" rows={4} required className={`${inputCls} resize-y`} />
      </div>
      <div className="flex flex-wrap items-center gap-3.5">
        <PixelButton type="submit" tone="red" size="md" shadow="lg" disabled={status === "sending"}>
          {f.submitLabel}
        </PixelButton>
        <p role="status" className="m-0 font-pixel text-[9px] leading-[1.8] text-[#1f7a2a]">
          {status === "sending" && f.status.sending}
          {status === "sent" && f.status.sent}
          {status === "mailto" && f.status.mailto}
          {status === "error" && (
            <span className="text-[#b8322a]">
              {f.status.error}{" "}
              <a href={profile.contact.email.href} className="underline">
                {profile.contact.email.display}
              </a>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
