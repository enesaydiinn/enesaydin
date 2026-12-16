import type { Metadata } from "next";
import Image from "next/image";
import { Award, CheckCircle2, GraduationCap, Linkedin, ShieldCheck, Sparkles } from "lucide-react";

import { BlogCard } from "@/components/BlogCard";
import { ButtonLink } from "@/components/ButtonLink";
import { CertificationCard } from "@/components/CertificationCard";
import { ConferenceCard } from "@/components/ConferenceCard";
import { CountUpMetric } from "@/components/CountUpMetric";
import { CourseCard } from "@/components/CourseCard";
import { OnlineCourseCard } from "@/components/OnlineCourseCard";
import { ReferenceMarquee } from "@/components/ReferenceMarquee";
import { SectionHeading } from "@/components/SectionHeading";
import {
  blogPosts,
  certifications,
  conferences,
  corporateTrainings,
  impactMetrics,
  onlineCourses,
  siteConfig,
  trustIndicators
} from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.title,
  description:
    "Enes Aydın'ın proje yönetimi, yapay zeka, yazılım süreçleri, dijital dönüşüm ve eğitim alanlarındaki deneyimi ve çalışmaları.",
  alternates: {
    canonical: "/"
  }
};

export default function HomePage() {
  return (
    <>
      <section
        id="anasayfa"
        className="hero-grid relative scroll-mt-24 overflow-hidden border-b border-brand-line bg-brand-canvas"
      >
        <div className="relative mx-auto grid max-w-7xl content-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[70vh] lg:grid-cols-[1fr_0.82fr] lg:items-center lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-md border border-brand-line bg-white px-3 py-2 text-sm font-semibold text-brand-ink shadow-sm">
              <Image
                src={siteConfig.logo}
                alt="Enes Aydın EA logosu"
                width={96}
                height={40}
                className="h-8 w-auto object-contain"
              />
              <span>Proje Yöneticisi · Teknoloji Danışmanı · Kurumsal Eğitmen</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold leading-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Enes Aydın
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-brand-muted">
              Proje yönetimi, teknoloji, yapay zeka, yazılım süreçleri ve dijital
              dönüşüm alanlarındaki deneyimimi; çalışmalarımı, eğitim içeriklerimi
              ve mesleki birikimimi burada paylaşıyorum.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/#hakkimda">Hakkımda</ButtonLink>
              <ButtonLink href="/#kurumsal-egitimler" variant="secondary">
                Çalışmaları İncele
              </ButtonLink>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative min-h-[420px] overflow-hidden">
              <Image
                src={siteConfig.profilePhoto}
                alt={siteConfig.profilePhotoAlt}
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-contain object-center"
                priority
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-5">
            {trustIndicators.map((indicator) => (
              <div
                key={indicator}
                className="flex items-start gap-2 rounded-lg border border-brand-line bg-white p-4 text-sm font-semibold text-brand-ink shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" aria-hidden="true" />
                {indicator}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {impactMetrics.map((metric) => (
            <CountUpMetric key={metric.label} value={metric.value} label={metric.label} />
          ))}
        </div>
      </section>

      <section id="kurumsal-egitimler" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Kurumsal Eğitimler"
              title="Kurumsal eğitim deneyimim"
              description="Farklı kurum ve ekiplerle yürüttüğüm teknoloji ve proje yönetimi eğitimlerinden seçili başlıklar."
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {corporateTrainings.slice(0, 6).map((course) => (
              <CourseCard course={course} key={course.slug} />
            ))}
          </div>
        </div>
      </section>

      <section id="online-egitimler" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Çevrim İçi Eğitimler"
            title="Yayınlanmış dijital eğitim içerikleri"
            description="Udemy, BTK Akademi, TutorialsPoint ve Uphop gibi platformlarda erişilebilen çevrim içi eğitimler."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {onlineCourses.map((course) => (
              <OnlineCourseCard course={course} key={`${course.platform}-${course.title}`} />
            ))}
          </div>
        </div>
      </section>

      <section id="konferanslar" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Konferanslar"
              title="Konferans ve etkinlik çalışmaları"
              description="Yapay zeka, proje yönetimi, DevSecOps ve dijital dönüşüm üzerine katıldığım etkinliklerden örnekler."
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {conferences.map((conference) => (
              <ConferenceCard conference={conference} key={conference.slug} />
            ))}
          </div>
        </div>
      </section>

      <section id="referanslar" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Referanslar"
            title="Kamu ve özel sektörde güven veren eğitim deneyimi"
            description="Farklı sektörlerden ekipler için tasarlanmış teknoloji, proje yönetimi ve dönüşüm eğitimleri."
            align="center"
          />
        </div>
        <div className="mt-10">
          <ReferenceMarquee />
        </div>
      </section>

      <section id="hakkimda" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Hakkımda"
              title="Teknik altyapı ve iş hedefleri arasında"
              description="Proje yönetimi, teknoloji ve eğitim alanlarındaki deneyimimi bir araya getiren profesyonel yolculuğum."
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/hakkimda" variant="secondary">
                Hakkımda
              </ButtonLink>
              <ButtonLink
                href={siteConfig.linkedin}
                variant="dark"
                icon={<Linkedin className="h-4 w-4" aria-hidden="true" />}
                target="_blank"
              >
                LinkedIn Profilim
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, title: "PMP odaklı proje yönetimi", text: "Standartları günlük proje kararlarına dönüştürme deneyimi." },
              { icon: Sparkles, title: "Yapay zeka farkındalığı", text: "Farklı ekiplerde uygulanan kullanım senaryoları." },
              { icon: GraduationCap, title: "Kurumsal eğitim tasarımı", text: "Kurum ihtiyaçlarına göre geliştirilmiş programlar." },
              { icon: Award, title: "Sertifikalı uzmanlık", text: "PMP, PSM, ISTQB ve akademik çalışma altyapısı." }
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-brand-line bg-brand-canvas p-5">
                <item.icon className="h-6 w-6 text-brand-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sertifikalar" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Sertifikalar"
              title="Yetkinlik alanlarını destekleyen sertifikalar"
              description="Proje yönetimi, çevik yaklaşımlar, yazılım testi ve global iletişim alanlarında güçlü uzmanlık zemini."
            />
            <ButtonLink href="/sertifikalar" variant="secondary" className="w-fit">
              Sertifikaları Gör
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {certifications.slice(0, 4).map((certification) => (
              <CertificationCard certification={certification} key={certification.name} />
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Blog"
            title="Proje yönetimi ve teknoloji gündeminden notlar"
            description="Proje yönetimi, yapay zeka ve teknoloji üzerine mesleki gözlemlerim ve uygulamaya dönük yazılarım."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard post={post} key={post.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-brand-line bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase text-brand-blue">Profesyonel Profil</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand-navy md:text-4xl">
              Deneyimimi yakından inceleyin
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-brand-muted">
              Kariyer yolculuğum, uzmanlık alanlarım ve sertifikalarımla ilgili ayrıntılar Hakkımda sayfasında.
            </p>
          </div>
          <ButtonLink href="/hakkimda" variant="primary">
            Profilimi İncele
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
