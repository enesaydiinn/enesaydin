import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { TrainingFilterGrid } from "@/components/TrainingFilterGrid";
import { corporateTrainings, siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kurumsal Eğitimler",
  description:
    "Enes Aydın'ın yapay zeka, proje yönetimi, PMP, çevik yaklaşım, DevSecOps ve yazılım testi alanlarındaki kurumsal eğitim çalışmaları.",
  alternates: {
    canonical: "/kurumsal-egitimler"
  }
};

const courseSchema = corporateTrainings.map((course) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name: course.title,
  description: course.description,
  provider: {
    "@type": "Person",
    name: siteConfig.name,
    sameAs: siteConfig.baseUrl
  },
  image: absoluteUrl(course.image),
  about: course.category
}));

export default function CorporateTrainingsPage() {
  return (
    <>
      <JsonLd data={courseSchema} />
      <section className="border-b border-brand-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Kurumsal Eğitimler", href: "/kurumsal-egitimler" }]} />
          <SectionHeading
            eyebrow="Kurumsal Eğitimler"
            title="Teknoloji ve proje yönetimi eğitimlerim"
            description="Kurum ve ekiplerle yürüttüğüm eğitim çalışmalarından seçili örnekler; konu başlıkları ve uygulama alanları."
            level={1}
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/referanslar" variant="secondary">
              Referansları İncele
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TrainingFilterGrid trainings={corporateTrainings} />
        </div>
      </section>
    </>
  );
}
