import Link from "next/link";
import { getProjectHighlight } from "@/data/project-highlights";
import type { Service } from "@/data/services";
import { experienceAreas, workExperiences, type DesignReasoning, type WorkExperience } from "@/data/work-experiences";

export function ExperienceSources({ experience }: { experience: WorkExperience }) {
  if (experience.sources.length === 0) {
    return <p className="mt-4 text-sm text-neutral-600">구현 기록 비공개</p>;
  }

  const primary = experience.sources.find(({ href }) => href.includes("/pull/")) ?? experience.sources[0];
  const more = experience.sources.filter((source) => source !== primary);
  return (
    <div className="mt-2 flex flex-wrap items-baseline gap-x-5">
      <Link href={primary.href} className="text-link">{primary.label} {primary.href.startsWith("/") ? "›" : "↗"}</Link>
      {more.length > 0 && (
        <details>
          <summary className="w-fit cursor-pointer rounded-sm py-3 text-sm font-semibold text-neutral-600 hover:underline focus-visible:outline-2">
            관련 근거 {more.length}개<span className="sr-only"> · {experience.title}</span>
          </summary>
          <ul className="border-l border-[var(--portfolio-rule)] pl-3">
            {more.map(({ href, label }) => (
              <li key={href}><Link href={href} className="text-link">{label} {href.startsWith("/") ? "›" : "↗"}</Link></li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export function CasePrinciple({ project }: { project: Service["id"] }) {
  return <DesignNote {...getProjectHighlight(project)} />;
}

function DesignNote({ principle, tradeoff, reference }: DesignReasoning) {
  return (
    <aside aria-label="설계 원리" className="my-5 border-l-2 border-neutral-300 pl-4 text-[15px] leading-7 text-neutral-700">
      <strong className="block break-keep text-neutral-900">{principle}</strong>
      <p className="mt-1 break-keep">{tradeoff}</p>
      <a href={reference.href} className="text-link">{reference.label} ↗</a>
    </aside>
  );
}

export default function WorkExperiences({ project }: { project: Service["id"] }) {
  const experiences: readonly WorkExperience[] = workExperiences[project];
  const featured = getProjectHighlight(project).experience;
  const groups = [...experienceAreas, undefined]
    .map((area) => ({ area, items: experiences.filter((item) => item.area === area) }))
    .filter(({ items }) => items.length > 0);
  return (
    <section id="experiences" aria-labelledby="experiences-heading" className="scroll-mt-6">
      <h2 id="experiences-heading" className="section-heading">작업과 해결 과정</h2>
      <details className="mt-2 text-sm">
        <summary className="w-fit cursor-pointer py-3 font-medium text-neutral-600 hover:underline">작업 {experiences.length}건 목차</summary>
        {groups.map(({ area, items }) => (
          <div key={area ?? "all"} className="pb-3">
            {area && <p className="py-2 font-semibold">{area}</p>}
            <ul className="divide-y divide-[var(--portfolio-rule)] border-t border-[var(--portfolio-rule)] pb-1">
              {items.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} className="text-link">{title}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </details>
      {groups.length > 1 && (
        <nav aria-label="분야별 작업" className="flex flex-wrap gap-x-5">
          {groups.map(({ area, items }, index) => (
            <a key={area} href={`#area-${index + 1}`} className="text-link">{area} {items.length}건</a>
          ))}
        </nav>
      )}
      {groups.map(({ area, items }, index) => {
        const CaseHeading = area ? "h4" : "h3";
        return (
          <div key={area ?? "all"}>
            {area && <h3 id={`area-${index + 1}`} className="mt-10 scroll-mt-6 text-lg font-semibold tracking-tight">{area}</h3>}
            <div className="mt-2 divide-y divide-[var(--portfolio-rule)] border-y border-[var(--portfolio-rule)]">
              {items.map((experience) => (
                <article key={experience.id} id={experience.id} className="scroll-mt-6 py-7 md:grid md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-6 md:py-9">
                  <p className="mb-2 text-sm font-medium text-neutral-600 md:mb-0 md:pt-1">{experience.category}</p>
                  <div>
                    <CaseHeading className="text-xl font-semibold tracking-tight">{experience.title}</CaseHeading>
                    <dl className="mt-4 space-y-2 leading-7 text-neutral-700">
                      <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                        <dt className="font-semibold text-neutral-900">제약</dt>
                        <dd>{experience.problem}</dd>
                      </div>
                      <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                        <dt className="font-semibold text-neutral-900">판단</dt>
                        <dd>{experience.change}</dd>
                      </div>
                      {experience.verification && (
                        <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                          <dt className="font-semibold text-neutral-900">검증</dt>
                          <dd>{experience.verification}</dd>
                        </div>
                      )}
                    </dl>
                    {experience.principle !== undefined ? <DesignNote {...experience} /> : experience.id === featured.id && <CasePrinciple project={project} />}
                    <ExperienceSources experience={experience} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
