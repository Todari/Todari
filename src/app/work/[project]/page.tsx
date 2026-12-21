import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import WorkExperiences from "@/components/WorkExperiences";
import { services } from "@/data/services";
import { workExperiences } from "@/data/work-experiences";

const projects = services.filter(({ id }) => id !== "forcletter" && id !== "geo");

type ProjectPageProps = { params: Promise<{ project: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ project: id }));
}

async function getProject(params: Promise<{ project: string }>) {
  const { project } = await params;
  const service = projects.find(({ id }) => id === project);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const service = await getProject(params);
  return {
    title: `${service.title} · 작업과 해결 과정`,
    description: workExperiences[service.id][0].change,
    alternates: { canonical: `https://todari.dev${service.caseStudy}` },
  };
}

export default async function ProjectWorkPage({ params }: ProjectPageProps) {
  const service = await getProject(params);

  return (
    <main className="portfolio-page portfolio-width min-h-screen pb-16">
      <header className="pt-5 pb-8 sm:pt-9">
        <Link href="/works" className="portfolio-link mb-5"><span aria-hidden="true">←</span> 전체 프로젝트</Link>
        <h1 className="page-title">{service.title}</h1>
        <div className="mt-4">
          <p className="text-sm text-neutral-600">{service.status} · {service.period}</p>
          <p className="mt-4 text-[17px] leading-8 text-neutral-700 sm:text-lg">{service.description}</p>
          <dl className="mt-4 leading-7">
            <dt className="font-semibold">담당 역할</dt>
            <dd className="text-neutral-700">{service.role}</dd>
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {service.url && (
              <a href={service.url} className="text-link">
                {service.linkLabel ?? "서비스 보기"} <span aria-hidden="true">↗</span>
              </a>
            )}
            {service.publicRepository && service.publicRepository !== service.url && (
              <a href={service.publicRepository} className="text-link">
                공개 코드 <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </header>
      <WorkExperiences project={service.id} />
    </main>
  );
}
