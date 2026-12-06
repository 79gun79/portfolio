import { motion } from 'motion/react';
import { Briefcase, ExternalLink, Layers } from 'lucide-react';
import { careerData } from '../data/careerData';
import { CareerProjectCard } from './career/CareerProjectCard';

function CompanyCard() {
  const { company, companyUrl, position, period, intro, metrics } = careerData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      className="relative mb-16 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-800 via-green-800 to-emerald-950 p-6 text-white shadow-xl shadow-emerald-900/15 sm:mb-20 sm:p-10 lg:p-12"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold ring-1 ring-white/15">
            <Briefcase className="h-4 w-4" />
            경력
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium ring-1 ring-white/15">
            {period}
          </span>
        </div>

        <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold sm:text-3xl lg:text-4xl">
          {company}
          <a
            href={companyUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${company} 홈페이지`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15 transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </h3>
        <p className="mt-2 text-base font-medium text-emerald-100 sm:text-lg">
          {position}
        </p>
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {intro}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col rounded-xl bg-white/10 p-4 ring-1 ring-white/15"
            >
              <dt className="order-2 mt-1 text-xs text-emerald-50/80 sm:text-sm">
                {metric.label}
              </dt>
              <dd className="text-2xl font-bold sm:text-3xl">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );
}

function OtherProjects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="mt-16 sm:mt-20"
    >
      <div className="mb-6 flex items-start gap-4">
        <Layers className="mt-1 h-6 w-6 shrink-0 text-slate-900" />
        <h3 className="text-xl font-bold text-slate-900 sm:text-2xl lg:text-3xl">
          그 외 프로젝트
        </h3>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {careerData.others.map((project) => (
          <li
            key={project.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-green-900">
                {project.period}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                {project.role}
              </span>
            </div>
            <h4 className="mb-2 text-base font-bold text-slate-900 sm:text-lg">
              {project.title}
            </h4>
            <p className="text-sm leading-relaxed text-slate-600">
              {project.description}
            </p>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Career() {
  return (
    <section
      id="career"
      className="relative bg-slate-50/60 px-4 py-20 sm:px-6 sm:py-32 lg:py-44"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: false, amount: 0.25 }}
          className="mb-10 sm:mb-14"
        >
          <div className="mb-4 text-sm font-medium text-slate-500 sm:mb-6 sm:text-base">
            Career
          </div>
          <h2 className="mb-3 text-3xl text-slate-900 sm:text-5xl lg:text-6xl">
            이런 일을 해왔습니다
          </h2>
          <p className="max-w-3xl text-base text-slate-600 sm:text-lg">
            실무에서 맡았던 프로젝트와, 그 과정에서 풀어낸 문제들입니다.
          </p>
        </motion.div>

        <CompanyCard />

        <div className="space-y-8 sm:space-y-10">
          {careerData.featured.map((project, index) => (
            <CareerProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <OtherProjects />
      </div>
    </section>
  );
}
