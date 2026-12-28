import type { MetadataRoute } from "next";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...services.map(({ caseStudy }) => ({
      url: `https://todari.dev${caseStudy}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: "https://todari.dev/works", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    {
      url: "https://todari.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: "https://todari.dev/writing",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://todari.dev/writing/app-tab-document",
      lastModified: new Date("2026-12-28"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/plan-card-event-loop",
      lastModified: new Date("2026-12-28"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/poki-reply-concurrency",
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/creator-price-estimates",
      lastModified: new Date("2026-11-20"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/auto-dm-recovery",
      lastModified: new Date("2026-11-20"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/marketing-reels-pipeline",
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/native-web-layout-compatibility",
      lastModified: new Date("2026-11-05"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/geo-aggregation-memory",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/ad-attribution-cohort",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/ec2-oom-incident",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/token-lifecycle",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/bluegreen-on-one-ec2",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/snapshot-50m-rows",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://todari.dev/writing/metronome-clock-sync",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
