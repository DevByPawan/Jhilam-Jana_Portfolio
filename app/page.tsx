"use client";

import Image from "next/image";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Cpu,
  ExternalLink,
  FileBadge,
  GraduationCap,
  Landmark,
  Mail,
  Medal,
  Menu,
  Mic2,
  NotebookTabs,
  Presentation,
  ScrollText,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionSection } from "@/components/motion-section";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  achievements,
  certifications,
  conferences,
  copyrights,
  extraCurricular,
  fdps,
  grants,
  journals,
  metrics,
  patents,
  professionalMemberships,
  profile,
  projects,
  researchInterests,
  resourcePerson,
  seminars,
  skillSet,
  subjectsTaught,
  type DetailItem,
} from "@/lib/portfolio-data";

const navItems = [
  ["Research", "research"],
  ["Publications", "publications"],
  ["IPR", "ipr"],
  ["Activities", "activities"],
  ["Contact", "contact"],
];

function SectionHeading({
  kicker,
  title,
  description,
  icon: Icon,
}: {
  kicker: string;
  title: string;
  description?: string;
  icon: typeof Sparkles;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          <Icon className="size-3.5 text-accent" />
          {kicker}
        </div>
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground md:text-5xl leading-tight">{title}</h2>
        {description ? <p className="mt-4 text-base leading-relaxed text-muted-foreground/90 md:text-lg">{description}</p> : null}
      </div>
    </div>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 32)}`} className="grid grid-cols-[2rem_1fr] gap-3 text-sm leading-relaxed text-muted-foreground/95">
          <span className="font-mono text-xs font-semibold text-accent/80 pt-0.5 select-none">
            {String(index + 1).padStart(2, "0")}.
          </span>
          <span className="text-foreground/90">{item}</span>
        </li>
      ))}
    </ol>
  );
}

function DetailGrid({ items }: { items: DetailItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <Card key={`${item.title}-${item.meta ?? ""}`} className="border-border/30 bg-card/45 hover:border-accent/25 hover:bg-card/75 transition-all duration-300 p-6 flex flex-col justify-between gap-4 shadow-sm rounded-xl">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {item.status ? (
                <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5 text-[10px] font-semibold text-accent uppercase tracking-wider">
                  {item.status}
                </span>
              ) : null}
              {item.meta ? (
                <span className="inline-flex items-center rounded-full border border-border/40 bg-secondary/40 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                  {item.meta}
                </span>
              ) : null}
            </div>
            <h4 className="font-serif text-lg font-semibold leading-snug text-foreground">
              {item.title}
            </h4>
            {item.description ? (
              <p className="text-sm leading-relaxed text-muted-foreground/90">
                {item.description}
              </p>
            ) : null}
          </div>
          {item.details?.length ? (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {item.details.map((detail) => (
                <span key={detail} className="inline-flex items-center rounded-md border border-border/40 bg-secondary/20 px-2 py-0.5 text-[10px] text-muted-foreground font-medium">
                  {detail}
                </span>
              ))}
            </div>
          ) : null}
        </Card>
      ))}
    </div>
  );
}

function DenseSection({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof Sparkles }) {
  return (
    <Card className="border-border/30 bg-card/45 p-6 md:p-8 rounded-xl shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex size-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/30 text-accent">
          <Icon className="size-4.5" />
        </div>
        <h3 className="font-serif text-lg font-semibold">{title}</h3>
      </div>
      <NumberedList items={items} />
    </Card>
  );
}

function PublicationCard({ item, index }: { item: string; index: number }) {
  const quoteMatch = item.match(/"([^"]+)"/);
  const paperTitle = quoteMatch ? quoteMatch[1] : item;
  const scholarUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(paperTitle)}`;

  return (
    <Card className="group relative border-border/30 bg-card/45 hover:border-accent/25 hover:bg-card/75 transition-all duration-300 p-5 flex flex-col justify-between gap-4 shadow-sm rounded-xl">
      <div className="grid grid-cols-[1.75rem_1fr] gap-2">
        <span className="font-mono text-xs font-semibold text-accent/80 select-none pt-0.5">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="space-y-1">
          <p className="text-sm leading-relaxed text-foreground/90 font-medium group-hover:text-foreground transition-colors duration-200">
            {item}
          </p>
        </div>
      </div>
      <div className="flex justify-end pt-1">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="h-8 px-3 text-xs gap-1.5 text-muted-foreground hover:text-accent hover:bg-accent/5 font-medium transition-colors"
        >
          <a href={scholarUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="size-3.5" />
            Google Scholar
          </a>
        </Button>
      </div>
    </Card>
  );
}

function TimelineList({ items }: { items: string[] }) {
  return (
    <div className="relative pl-6 border-l border-border/45 ml-2 py-2 space-y-6">
      {items.map((item, index) => (
        <div key={`${index}-${item.slice(0, 32)}`} className="relative group">
          <div className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-background transition-colors duration-200 group-hover:bg-accent" />
          <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors duration-200">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}

function TimelineSection({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof Sparkles }) {
  return (
    <Card className="border-border/30 bg-card/30 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex size-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/30 text-accent">
          <Icon className="size-4.5" />
        </div>
        <h3 className="font-serif text-lg font-semibold">{title}</h3>
      </div>
      <TimelineList items={items} />
    </Card>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    affiliation: profile.affiliation,
    email: profile.email,
    alumniOf: "Jadavpur University",
    knowsAbout: researchInterests,
  };

  return (
    <main className="relative overflow-hidden min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="academic-grid pointer-events-none absolute inset-x-0 top-0 h-[44rem]" />

      <header className="sticky top-0 z-50 border-b border-border/30 bg-background/60 backdrop-blur-md transition-all duration-300">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
          <a href="#" className="font-serif text-lg font-semibold tracking-tight hover:text-accent transition-colors duration-200">
            {profile.name}
          </a>
          
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map(([label, href]) => (
              <Button key={href} asChild variant="ghost" size="sm" className="transition-all duration-200 hover:text-accent font-medium">
                <a href={`#${href}`}>{label}</a>
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-accent/10 hover:text-accent transition-colors duration-200 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </nav>
        
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="border-b border-border/30 bg-background/95 backdrop-blur-md md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-2 px-4 py-4 sm:px-6">
                {navItems.map(([label, href]) => (
                  <a
                    key={href}
                    href={`#${href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent/10 hover:text-accent transition-all duration-200"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="min-w-0 flex flex-col justify-center">
          <div className="mb-6">
            <Badge variant="outline" className="bg-accent/5 border-accent/20 text-accent font-medium tracking-wide">
              {profile.scholar}
            </Badge>
          </div>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold tracking-tighter text-foreground md:text-7xl leading-[1.05] mb-6">
            {profile.name}
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-foreground/90 font-medium md:text-2xl mb-4">{profile.role}</p>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground/90 mb-2">{profile.affiliation}</p>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground/80 mb-8">{profile.department}</p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Button asChild className="shadow hover:shadow-md transition-all duration-200">
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4" />
                Contact
              </a>
            </Button>
            <Button asChild variant="outline" className="hover:bg-accent/5 hover:text-accent transition-all duration-200">
              <a href="#publications">
                <ExternalLink className="size-4" />
                Publications
              </a>
            </Button>
          </div>

          <div className="rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm shadow-sm overflow-hidden divide-y divide-border/20 md:divide-y-0 md:divide-x grid grid-cols-2 md:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="group p-5 text-center transition-all duration-300 hover:bg-accent/5">
                <div className="text-3xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent duration-300">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80 group-hover:text-muted-foreground transition-colors duration-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-w-0 flex justify-center lg:justify-end">
          <div className="absolute -inset-4 rounded-[2rem] bg-accent/5 blur-2xl pointer-events-none" />
          <div className="relative p-3 rounded-2xl border border-border/40 bg-background shadow-xl hover:shadow-2xl transition-all duration-500 max-w-[420px] w-full">
            <div className="relative overflow-hidden rounded-xl border border-border/20">
              <Image 
                src="/profile.jpg" 
                alt={`${profile.name} at an academic conference`} 
                width={1280} 
                height={1280} 
                priority 
                className="aspect-[4/5] object-cover object-center transition-transform duration-700 hover:scale-[1.02]" 
              />
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="Academic Profile" title="Teaching, tools, and research focus" description="A complete academic snapshot extracted from the uploaded profile." icon={GraduationCap} />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-border/30 bg-card/45 p-6 md:p-8 rounded-xl shadow-sm">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="font-serif text-xl">Skill Set</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              {skillSet.map((group) => (
                <div key={group.label} className="border-b border-border/20 last:border-0 pb-4 last:pb-0">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground/85">{group.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {group.values.map((value) => (
                      <span key={value} className="inline-flex items-center rounded-md border border-border/40 bg-secondary/10 px-2.5 py-1 text-xs text-muted-foreground font-medium hover:border-accent/30 hover:text-accent transition-colors duration-200">
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="grid gap-6">
            <DenseSection title="Subjects Taught" items={subjectsTaught} icon={BookOpen} />
            <DenseSection title="Research Interests" items={researchInterests} icon={Cpu} />
          </div>
        </div>
      </MotionSection>

      <MotionSection id="research" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="Research" title="Grants and projects" description="Grant-in-aid, seed support, and degree research projects preserved from the profile." icon={Landmark} />
        <div className="space-y-12">
          <DetailGrid items={grants} />
          <DetailGrid items={projects} />
        </div>
      </MotionSection>

      <MotionSection id="publications" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="Research Publications" title="Journals and conferences" description="Every journal and conference entry from the PDF, including submitted, accepted, and selected paper notes." icon={ScrollText} />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/30 text-accent">
                <NotebookTabs className="size-4.5" />
              </div>
              <h3 className="font-serif text-xl font-semibold">Journals</h3>
            </div>
            <div className="grid gap-4">
              {journals.map((journal, idx) => (
                <PublicationCard key={`journal-${idx}`} item={journal} index={idx} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/30 text-accent">
                <Presentation className="size-4.5" />
              </div>
              <h3 className="font-serif text-xl font-semibold">Conferences</h3>
            </div>
            <div className="grid gap-4">
              {conferences.map((conf, idx) => (
                <PublicationCard key={`conf-${idx}`} item={conf} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="ipr" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="Intellectual Property" title="Patents and copyrights" description="Filed, hearing, granted, and software copyright records listed in the source PDF." icon={BadgeCheck} />
        <div className="grid gap-8 lg:grid-cols-2">
          <TimelineSection title="Patents" items={patents} icon={BadgeCheck} />
          <TimelineSection title="Copyrights" items={copyrights} icon={FileBadge} />
        </div>
      </MotionSection>

      <MotionSection id="activities" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading kicker="Academic Activities" title="Development, workshops, achievements, and service" description="Training, certification, FDP, seminars, accomplishments, memberships, resource person activity, and extra-curricular activity." icon={Award} />
        <div className="space-y-8">
          <DetailGrid items={certifications} />
          <TimelineSection title="Faculty Development Programmes" items={fdps} icon={GraduationCap} />
          <TimelineSection title="Seminars, Webinar and Accomplishments" items={seminars} icon={Mic2} />
          <TimelineSection title="Achievements" items={achievements} icon={Medal} />
          <div className="grid gap-8 lg:grid-cols-3">
            <TimelineSection title="Professional Membership" items={professionalMemberships} icon={Users} />
            <div className="lg:col-span-2">
              <TimelineSection title="Resource Person" items={resourcePerson} icon={BriefcaseBusiness} />
            </div>
          </div>
          <TimelineSection title="Extra-Curricular Activities" items={extraCurricular} icon={Sparkles} />
        </div>
      </MotionSection>

      <MotionSection id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Card className="border-border/30 bg-card/50 backdrop-blur-sm p-8 md:p-12 shadow-md rounded-2xl">
          <CardContent className="grid gap-8 p-0 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground md:text-5xl leading-none">Contact</h2>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground/95">{profile.department}</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground/80">{profile.affiliation}</p>
            </div>
            <Button asChild variant="default" className="transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow">
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4" />
                {profile.email}
              </a>
            </Button>
          </CardContent>
        </Card>
      </MotionSection>
    </main>
  );
}
