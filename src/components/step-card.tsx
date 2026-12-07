import type { Step } from "@/data/content";
import { Recorder } from "@/components/recorder";

export function StepCard({ step, tall = false }: { step: Step; tall?: boolean }) {
  return (
    <article
      data-part={`step ${step.n}`}
      className={tall ? "relative flex h-[700px] flex-col" : "relative"}
    >
      <Recorder src={step.image} alt={step.alt} chrome={step.chrome} line={step.line} tall={tall} />
      <div className="mt-3 flex gap-3">
        <span
          className={
            step.n <= 3
              ? "grid size-8 shrink-0 place-items-center bg-teal font-display text-xl leading-none text-paper"
              : "grid size-8 shrink-0 place-items-center bg-ink font-display text-xl leading-none text-paper"
          }
        >
          {step.n}
        </span>
        <div>
          <h3 className="text-ink t-kicker">{step.title}</h3>
          <p className="mt-1 font-serif text-sm leading-snug text-ink">{step.body}</p>
        </div>
      </div>
    </article>
  );
}
