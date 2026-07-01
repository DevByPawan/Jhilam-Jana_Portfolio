import Image from "next/image";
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
  Mic2,
  NotebookTabs,
  Presentation,
  ScrollText,
  Sparkles,
  Users,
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
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          <Icon className="size-3.5 text-accent" />
          {kicker}
        </div>
        <h2 className="font-serif text-3xl font-semibold tracking-normal text-foreground md:text-5xl">{title}</h2>
        {description ? <p className="mt-3 text-base leading-7 text-muted-foreground md:text-lg">{description}</p> : null}
      </div>
    </div>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 32)}`} className="grid grid-cols-[2.5rem_1fr] gap-3 text-sm leading-6 text-muted-foreground">
          <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
            {index + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function DetailGrid({ items }: { items: DetailItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={`${item.title}-${item.meta ?? ""}`} className="overflow-hidden border-border/70 bg-card/82 backdrop-blur">
          <CardHeader>
            <div className="flex flex-wrap gap-2">
              {item.status ? <Badge variant="outline">{item.status}</Badge> : null}
              {item.meta ? <Badge>{item.meta}</Badge> : null}
            </div>
            <CardTitle className="leading-6">{item.title}</CardTitle>
          </CardHeader>
          {(item.description || item.details?.length) ? (
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              {item.description ? <p>{item.description}</p> : null}
              {item.details?.length ? (
                <div className="flex flex-wrap gap-2">
                  {item.details.map((detail) => (
                    <Badge key={detail} variant="outline">
                      {detail}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </CardContent>
          ) : null}
        </Card>
      ))}
    </div>
  );
}

function DenseSection({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof Sparkles }) {
  return (
    <Card className="border-border/70 bg-card/82 backdrop-blur">
      <CardHeader className="flex-row items-center gap-3 space-y-0">
        <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Icon className="size-5" />
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <NumberedList items={items} />
      </CardContent>
    </Card>
  );
}

export default function Home() {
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
    <main className="relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="academic-grid pointer-events-none absolute inset-x-0 top-0 h-[44rem]" />

      <header className="sticky top-0 z-50 border-b bg-background/78 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
          <a href="#" className="font-serif text-lg font-semibold tracking-normal">
            {profile.name}
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map(([label, href]) => (
              <Button key={href} asChild variant="ghost" size="sm">
                <a href={`#${href}`}>{label}</a>
              </Button>
            ))}
          </div>
          <ThemeToggle />
        </nav>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <div className="min-w-0">
          <Badge variant="outline" className="mb-5 bg-background/70 backdrop-blur">
            {profile.scholar}
          </Badge>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold tracking-normal text-foreground md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-muted-foreground md:text-2xl">{profile.role}</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{profile.affiliation}</p>
          <p className="mt-2 max-w-3xl text-base leading-7 text-muted-foreground">{profile.department}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail />
                Contact
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#publications">
                <ExternalLink />
                Publications
              </a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border bg-background/60 p-4 backdrop-blur">
                <div className="text-3xl font-semibold">{metric.value}</div>
                <div className="mt-1 text-xs font-medium uppercase text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-w-0">
          <div className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-lg border bg-card shadow-2xl">
            <Image src="/profile.jpg" alt={`${profile.name} at an academic conference`} width={1280} height={1280} priority className="aspect-[4/5] object-cover object-center" />
          </div>
        </div>
      </section>

      <MotionSection className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading kicker="Academic Profile" title="Teaching, tools, and research focus" description="A complete academic snapshot extracted from the uploaded profile." icon={GraduationCap} />
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border/70 bg-card/82 backdrop-blur">
            <CardHeader>
              <CardTitle>Skill Set</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {skillSet.map((group) => (
                <div key={group.label}>
                  <div className="mb-2 text-sm font-semibold">{group.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {group.values.map((value) => (
                      <Badge key={value} variant="outline">
                        {value}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="grid gap-4">
            <DenseSection title="Subjects Taught" items={subjectsTaught} icon={BookOpen} />
            <DenseSection title="Research Interests" items={researchInterests} icon={Cpu} />
          </div>
        </div>
      </MotionSection>

      <MotionSection id="research" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading kicker="Research" title="Grants and projects" description="Grant-in-aid, seed support, and degree research projects preserved from the profile." icon={Landmark} />
        <div className="space-y-10">
          <DetailGrid items={grants} />
          <DetailGrid items={projects} />
        </div>
      </MotionSection>

      <MotionSection id="publications" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading kicker="Research Publications" title="Journals and conferences" description="Every journal and conference entry from the PDF, including submitted, accepted, and selected paper notes." icon={ScrollText} />
        <div className="grid gap-5 lg:grid-cols-2">
          <DenseSection title="Journals" items={journals} icon={NotebookTabs} />
          <DenseSection title="Conferences" items={conferences} icon={Presentation} />
        </div>
      </MotionSection>

      <MotionSection id="ipr" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading kicker="Intellectual Property" title="Patents and copyrights" description="Filed, hearing, granted, and software copyright records listed in the source PDF." icon={FileBadge} />
        <div className="grid gap-5 lg:grid-cols-2">
          <DenseSection title="Patents" items={patents} icon={BadgeCheck} />
          <DenseSection title="Copyrights" items={copyrights} icon={FileBadge} />
        </div>
      </MotionSection>

      <MotionSection id="activities" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading kicker="Academic Activities" title="Development, workshops, achievements, and service" description="Training, certification, FDP, seminars, accomplishments, memberships, resource person activity, and extra-curricular activity." icon={Award} />
        <div className="space-y-5">
          <DetailGrid items={certifications} />
          <DenseSection title="Faculty Development Programmes" items={fdps} icon={GraduationCap} />
          <DenseSection title="Seminars, Webinar and Accomplishments" items={seminars} icon={Mic2} />
          <DenseSection title="Achievements" items={achievements} icon={Medal} />
          <div className="grid gap-5 lg:grid-cols-3">
            <DenseSection title="Professional Membership" items={professionalMemberships} icon={Users} />
            <div className="lg:col-span-2">
              <DenseSection title="Resource Person" items={resourcePerson} icon={BriefcaseBusiness} />
            </div>
          </div>
          <DenseSection title="Extra-Curricular Activities" items={extraCurricular} icon={Sparkles} />
        </div>
      </MotionSection>

      <MotionSection id="contact" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="border-border/70 bg-primary text-primary-foreground">
          <CardContent className="grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-normal md:text-5xl">Contact</h2>
              <p className="mt-4 max-w-3xl leading-7 opacity-90">{profile.department}</p>
              <p className="mt-2 max-w-3xl leading-7 opacity-90">{profile.affiliation}</p>
            </div>
            <Button asChild variant="secondary">
              <a href={`mailto:${profile.email}`}>
                <Mail />
                {profile.email}
              </a>
            </Button>
          </CardContent>
        </Card>
      </MotionSection>
    </main>
  );
}
