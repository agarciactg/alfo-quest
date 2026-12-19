"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { PixelButton } from "./PixelButton";

// Ventana modal pixel sobre <dialog> nativo: atrapa el foco, cierra con Esc,
// devuelve el foco al botón que la abrió y se pinta en la capa superior.
// Clic en el fondo oscuro → cerrar.

interface PixelDialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  title: ReactNode;
  closeLabel: string;
  borderColor?: string;
  maxWidth?: number;
  children: ReactNode;
}

export function PixelDialog({
  open,
  onClose,
  label,
  title,
  closeLabel,
  borderColor = "#f7f3e3",
  maxWidth = 560,
  children,
}: PixelDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="pixel-dialog m-auto max-h-[90vh] w-[calc(100%-40px)] overflow-visible bg-transparent p-0 text-cream backdrop:bg-[rgba(4,8,20,.82)]"
      style={{ maxWidth }}
    >
      {open && (
        <div
          className="flex max-h-[90vh] flex-col gap-4 overflow-auto bg-panel p-[22px]"
          style={{ border: `4px solid ${borderColor}`, boxShadow: "8px 8px 0 #000", animation: "pop .2s steps(3)" }}
        >
          <div className="flex items-center justify-between gap-2.5">
            <p className="m-0 font-pixel text-sm text-gold">{title}</p>
            <PixelButton tone="red" size="xs" shadow="none" onClick={onClose} autoFocus>
              {closeLabel}
            </PixelButton>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
