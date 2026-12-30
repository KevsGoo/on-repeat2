import { PRODUCTION_STEPS } from "@/lib/production";

interface ProductionStepsProps {
  className?: string;
  tone?: "ink" | "bone";
}

export function ProductionSteps({ className = "", tone = "ink" }: ProductionStepsProps) {
  const dark = tone === "bone";

  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-3 ${className}`}>
      {PRODUCTION_STEPS.map((step, index) => (
        <div
          key={step.title}
          className={`border-t pt-4 ${
            dark ? "border-[var(--or-line)]" : "border-[var(--or-ink)]"
          }`}
        >
          <span
            className={`or-editorial text-[2rem] leading-none ${
              dark ? "text-[var(--or-paper-cream)]" : "text-[var(--or-rust)]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <p
            className={`or-mono mt-3 text-[12px] leading-[1.4] tracking-[0.36px] ${
              dark ? "text-[var(--or-paper-cream)]" : "text-[var(--or-ink)]"
            }`}
          >
            {step.title}
          </p>
          <p
            className={`or-saans mt-2 text-[0.82rem] leading-[1.5] ${
              dark ? "text-[var(--or-paper-cream)]/70" : "text-[var(--or-ink)]/70"
            }`}
          >
            {step.text}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProductionSteps;
