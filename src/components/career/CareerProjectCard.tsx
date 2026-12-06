import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CareerProject } from '../../data/careerData';
import { ChallengeItem } from './ChallengeItem';

type CareerProjectCardProps = {
  project: CareerProject;
  index: number;
};

export function CareerProjectCard({ project, index }: CareerProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.14),transparent_62%)]" />

      <div className="relative p-6 sm:p-8 lg:p-10">
        <header className="mb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-bold text-emerald-600">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-900 sm:text-sm">
              {project.period}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 sm:text-sm">
              {project.role}
            </span>
          </div>
          <h4 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {project.title}
          </h4>
          <p className="mt-1 text-base font-medium text-emerald-700 sm:text-lg">
            {project.subtitle}
          </p>
        </header>

        <p className="mb-8 max-w-4xl text-base leading-relaxed text-slate-700 sm:text-lg">
          {project.summary}
        </p>

        <dl className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col rounded-xl border border-emerald-100 bg-emerald-50/50 p-4"
            >
              <dt className="order-2 mt-1 text-xs text-slate-600 sm:text-sm">
                {metric.label}
              </dt>
              <dd className="text-lg font-bold text-emerald-800 sm:text-2xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mb-8">
          <div className="mb-3 text-sm font-semibold text-slate-900">
            주요 작업
          </div>
          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full border border-emerald-200/60 bg-emerald-50/70 px-3 py-1 text-xs font-semibold text-emerald-800"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50/60 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none sm:text-base"
        >
          {isOpen
            ? '기술적 도전 접기'
            : `기술적 도전 ${project.challenges.length}가지 보기`}
          <ChevronDown
            className={`h-4 w-4 text-emerald-700 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="challenges"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <ol className="mt-6 space-y-4">
                {project.challenges.map((challenge, challengeIndex) => (
                  <ChallengeItem
                    key={challenge.title}
                    challenge={challenge}
                    index={challengeIndex}
                  />
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
