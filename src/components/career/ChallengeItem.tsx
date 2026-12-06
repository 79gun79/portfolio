import type { CareerChallenge } from '../../data/careerData';

type ChallengeItemProps = {
  challenge: CareerChallenge;
  index: number;
};

function StepLabel({ children, tone }: { children: string; tone: string }) {
  return (
    <span
      className={`inline-flex w-16 shrink-0 items-center justify-center rounded-md text-xs font-bold tracking-wide ${tone}`}
    >
      {children}
    </span>
  );
}

export function ChallengeItem({ challenge, index }: ChallengeItemProps) {
  return (
    <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
      <h5 className="mb-4 flex items-start gap-3 text-base font-bold text-slate-900 sm:text-lg">
        <span className="mt-0.5 font-mono text-sm text-emerald-600">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span>{challenge.title}</span>
      </h5>

      <div className="space-y-3 text-sm leading-relaxed break-words text-slate-700 sm:text-base">
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
          <StepLabel tone="bg-rose-50 text-rose-700">문제</StepLabel>
          <p className="min-w-0 flex-1">{challenge.problem}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
          <StepLabel tone="bg-sky-50 text-sky-700">해결</StepLabel>
          <ul className="min-w-0 flex-1 space-y-1.5">
            {challenge.solution.map((step) => (
              <li key={step} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
          <StepLabel tone="bg-emerald-50 text-emerald-700">결과</StepLabel>
          <p className="min-w-0 flex-1 font-semibold text-slate-900">
            {challenge.result}
          </p>
        </div>
      </div>
    </li>
  );
}
