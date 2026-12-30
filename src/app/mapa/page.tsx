"use client";

import { useEffect, useRef, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_OUT } from "@/lib/motion";
import { db } from "@/lib/firestore";
// eslint-disable-next-line import/default
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { CalendarDays, MapPin, Mic2, X } from "lucide-react";
import { Button } from "glisse";
import BrandNav from "@/components/brand/BrandNav";
import BrandFooter from "@/components/brand/BrandFooter";
import { SkipLink } from "@/components/brand/SkipLink";
import { Reveal } from "@/components/brand/Reveal";

interface Evento {
  id: string;
  nombre: string;
  artista: string;
  lugar: string;
  fecha: string;
  hora: string;
  genero: string;
  lat: number;
  lng: number;
}

export default function MapaEventos() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState<Evento | null>(null);
  const [mapError, setMapError] = useState(false);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "eventos"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Evento));
      setEventos(data);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!mapContainer.current) return;

    try {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/dark-v11",
        center: [-74.0721, 4.711],
        zoom: 11,
      });
      map.current.addControl(new mapboxgl.NavigationControl(), "top-right");
    } catch (error) {
      console.error("Map initialization failed:", error);
      setMapError(true);
    }

    return () => {
      try {
        map.current?.remove();
      } catch {
        // Mapbox may fail to clean up after a failed WebGL init.
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current || mapError) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    eventos.forEach((evento) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "evento-marker";
      el.setAttribute("aria-label", `Ver ${evento.nombre} en ${evento.lugar}`);
      el.style.cssText = `
        width: 18px;
        height: 18px;
        background: #5a1a2b;
        border: 2px solid #e8dcc0;
        cursor: pointer;
        padding: 0;
        outline: 2px solid #8a6d3b;
        outline-offset: 2px;
      `;
      el.addEventListener("click", () => setEventoSeleccionado(evento));

      const marker = new mapboxgl.Marker(el)
        .setLngLat([evento.lng, evento.lat])
        .addTo(map.current!);
      markersRef.current.push(marker);
    });
  }, [eventos, mapError]);

  return (
    <div className="onrepeat pp-page min-h-screen bg-[#e8dcc0] text-[#2b2018]">
      <SkipLink />
      <BrandNav />

      <main id="main">
        {/* 1 · CHAPTER HEAD */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Agenda en vivo · Registro de eventos</span>
              <strong>OR · MAP · 001</strong>
            </div>
            <Reveal press>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <h1 className="pp-title">Eventos en vivo</h1>
                  <p className="pp-dek mt-4">
                    Conciertos y eventos musicales en Colombia. Toca un punto del mapa o un evento
                    de la lista para ver los detalles.
                  </p>
                </div>
                <span className="pp-meta shrink-0">
                  {eventos.length} {eventos.length === 1 ? "en cartel" : "en cartel"}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2 · MAPA — framed document window */}
        <section className="pp-cream pp-sec">
          <div className="pp-wrap">
            <div
              className="pp-frame w-full overflow-hidden"
              style={{ height: "58vh", minHeight: 340, background: "#2b2018" }}
            >
              <div ref={mapContainer} className="h-full w-full" />
              {mapError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2b2018] p-6 text-center text-[#e8dcc0]">
                  <p
                    className="uppercase"
                    style={{
                      fontFamily: '"Passport Archivo", sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(1.4rem, 3vw, 2rem)",
                      lineHeight: 1.05,
                    }}
                  >
                    Mapa no disponible
                  </p>
                  <p className="mt-3 max-w-xs text-[0.8rem] leading-[1.6]" style={{ color: "rgba(232,220,192,0.7)" }}>
                    Tu navegador no pudo iniciar el mapa. Puedes ver todos los eventos en la lista
                    de abajo.
                  </p>
                </div>
              )}
              {!mapError && eventos.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(232,220,192,0.9)" }}>
                  <p className="pp-meta">No hay eventos disponibles aún</p>
                </div>
              )}
              <span className="pp-frame-cap">Bogotá · Colombia · On Repeat</span>
            </div>
          </div>
        </section>

        {/* 3 · REGISTRO — event rows */}
        <section className="pp-paper pp-sec">
          <div className="pp-wrap">
            <div className="pp-doc pp-mono">
              <span>Próximos eventos</span>
              <strong>
                {String(eventos.length).padStart(2, "0")} EN CARTEL
              </strong>
            </div>

            {eventos.length === 0 ? (
              <p className="mt-8 text-[0.9rem]" style={{ color: "#5b4a33" }}>
                No hay eventos en esta categoría.
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {eventos.map((evento, i) => (
                  <Reveal key={evento.id} press delay={Math.min(i, 6) * 50}>
                    <button
                      type="button"
                      onClick={() => setEventoSeleccionado(evento)}
                      className="group flex w-full items-start justify-between gap-4 border-b-2 py-5 text-left"
                      style={{ borderColor: "rgba(43,32,24,0.55)" }}
                    >
                      <div>
                        <p className="pp-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "#6b5b3f" }}>
                          {evento.genero}
                        </p>
                        <p
                          className="mt-1.5 uppercase leading-[1.05] text-[#2b2018] transition-colors group-hover:text-[#5a1a2b]"
                          style={{ fontFamily: '"Passport Archivo", sans-serif', fontWeight: 900, fontSize: "1.5rem" }}
                        >
                          {evento.nombre}
                        </p>
                        <p className="mt-1.5 flex items-center gap-1.5 text-[0.8rem]" style={{ color: "#5b4a33" }}>
                          <Mic2 className="h-3.5 w-3.5" aria-hidden="true" /> {evento.artista}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[0.8rem]" style={{ color: "#5b4a33" }}>
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {evento.lugar}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="pp-mono flex items-center justify-end gap-1.5 text-[12px]">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          {evento.fecha}
                        </p>
                        <p className="pp-mono mt-1 text-[12px]" style={{ color: "#6b5b3f" }}>
                          {evento.hora}
                        </p>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4 · WINE BAND — closing */}
        <section className="pp-wine pp-sec">
          <div className="pp-wrap">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="pp-title pp-title-sm">Nos vemos en el concierto.</h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-[0.92rem] leading-[1.65]" style={{ color: "rgba(232,220,192,0.75)" }}>
                  On Repeat cubre los eventos de la escena en vivo. Si quieres que estemos en el
                  tuyo, escríbenos.
                </p>
                <Button
                  variant="filled"
                  tint="#e8dcc0"
                  style={{ color: "#5a1a2b" }}
                  className="pp-glisse mt-5"
                  onClick={() => {
                    window.location.href = "mailto:onrepeattco@gmail.com";
                  }}
                >
                  onrepeattco@gmail.com
                </Button>
              </div>
            </div>
            <div className="pp-mrz pp-mono mt-12" style={{ color: "rgba(232,220,192,0.9)" }}>
              {`OR<BOGOTA<<AGENDA<<EVENTOS${"<".repeat(10)}EN<VIVO<<MAPA<<`}
            </div>
          </div>
        </section>
      </main>

      <BrandFooter />

      <AnimatePresence>
        {eventoSeleccionado && (
          <motion.div
            key={eventoSeleccionado.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="fixed bottom-6 left-1/2 z-[90] w-[92%] max-w-md -translate-x-1/2"
          >
            <div
              className="relative border-[2.5px] border-[#2b2018] p-5 text-[#e8dcc0]"
              style={{ background: "#5a1a2b", boxShadow: "6px 6px 0 rgba(43,32,24,0.35)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="pp-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "rgba(232,220,192,0.75)" }}>
                    {eventoSeleccionado.genero}
                  </span>
                  <h3
                    className="mt-3 uppercase"
                    style={{
                      fontFamily: '"Passport Archivo", sans-serif',
                      fontWeight: 900,
                      fontSize: "1.7rem",
                      lineHeight: 1.05,
                    }}
                  >
                    {eventoSeleccionado.nombre}
                  </h3>
                </div>
                <Button
                  variant="glass"
                  size="lg"
                  icon={<X aria-hidden="true" />}
                  onClick={() => setEventoSeleccionado(null)}
                  aria-label="Cerrar detalle del evento"
                />
              </div>
              <p className="mt-3 flex items-center gap-2 text-[0.82rem]" style={{ color: "rgba(232,220,192,0.85)" }}>
                <Mic2 className="h-4 w-4" aria-hidden="true" />
                {eventoSeleccionado.artista}
              </p>
              <p className="mt-1 flex items-center gap-2 text-[0.82rem]" style={{ color: "rgba(232,220,192,0.85)" }}>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {eventoSeleccionado.lugar}
              </p>
              <p className="mt-1 flex items-center gap-2 text-[0.82rem]" style={{ color: "rgba(232,220,192,0.85)" }}>
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {eventoSeleccionado.fecha} · {eventoSeleccionado.hora}
              </p>
              <div className="pp-mrz pp-mono mt-4" style={{ color: "rgba(232,220,192,0.9)", fontSize: "10px" }}>
                {`EVENTO<<DETALLE${"<".repeat(8)}ONREPEAT<<`}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
