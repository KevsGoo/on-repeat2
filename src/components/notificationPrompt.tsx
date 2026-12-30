"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "glisse";
import { requestNotificationPermission } from "@/lib/firebase";

export default function NotificationPrompt() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.pathname.startsWith("/admin")) return;
    if (window.location.pathname.startsWith("/checkout")) return;
    if (typeof Notification === "undefined" || Notification.permission !== "default") return;

    // Keep the cover clean: ask only after the visitor has engaged with the page.
    let armed = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, 2000);

    const onScroll = () => {
      if (armed && window.scrollY > 420) {
        setShow(true);
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(arm);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleAccept = async () => {
    setLoading(true);
    try {
      const token = await requestNotificationPermission();
      if (token) {
        await fetch("/api/save-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        setAccepted(true);
        setTimeout(() => setShow(false), 2000);
      } else {
        setShow(false);
      }
    } catch (error) {
      console.error("Error:", error);
      setShow(false);
    }
    setLoading(false);
  };

  if (!show) return null;

  return (
    <div className="or-toast onrepeat fixed bottom-4 left-4 z-[70] w-[calc(100%-2rem)] max-w-sm">
      <div
        className="rounded-[var(--radius-cards)] border border-[var(--or-gallery-black)]/12 bg-[var(--or-paper-cream)] p-3 text-[var(--or-ink)]"
        role="dialog"
        aria-label="Notificaciones de On Repeat"
      >
        {accepted ? (
          <p className="or-mono text-[12px] leading-[1.4] tracking-[0.36px]">
            Notificaciones activadas
          </p>
        ) : (
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--or-rust)]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="or-mono text-[12px] leading-[1.2] tracking-[0.36px] opacity-55">
                Notificaciones
              </p>
              <p className="or-saans mt-0.5 text-[0.78rem] leading-[1.4]">
                Nuevos conciertos y videos
              </p>
            </div>
            <Button
              variant="filled"
              tint="var(--or-rust)"
              loading={loading}
              className="or-glisse"
              onClick={handleAccept}
            >
              Activar
            </Button>
            <Button
              variant="glass"
              size="sm"
              icon={<X aria-hidden="true" />}
              onClick={() => setShow(false)}
              aria-label="Cerrar notificaciones"
            />
          </div>
        )}
      </div>
    </div>
  );
}
