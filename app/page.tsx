"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileBadge,
  GraduationCap,
  Landmark,
  Mail,
  Medal,
  Menu,
  Mic2,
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
import { ExpandableList } from "@/components/ui/ExpandableList";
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

function PublicationCard({ item, index, type }: { item: string; index: number; type: "journal" | "conference" }) {
  const [copied, setCopied] = useState(false);
  const quoteMatch = item.match(/"([^"]+)"/);
  const paperTitle = quoteMatch ? quoteMatch[1] : item;
  const scholarUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(paperTitle)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy citation: ", err);
    }
  };

  // Forward-compatible DOI parser
  const doiRegex = /(https?:\/\/doi\.org\/[^\s,]+|doi:\s*[^\s,]+)/i;
  const doiMatch = item.match(doiRegex);
  const doiUrl = doiMatch ? (doiMatch[1].startsWith("http") ? doiMatch[1] : `https://doi.org/${doiMatch[1].replace(/doi:\s*/i, "")}`) : null;
  const doiDisplay = doiMatch ? doiMatch[1].replace(/https?:\/\/doi\.org\//i, "") : null;

  return (
    <Card className="group relative border border-border/30 bg-card/45 hover:border-accent/25 hover:bg-card/75 transition-all duration-200 p-6 flex flex-col justify-between gap-4 shadow-sm rounded-xl">
      <div className="grid grid-cols-[auto_1fr] gap-4">
        <div className="flex flex-col items-center gap-1.5 pt-0.5 select-none shrink-0 min-w-[2.75rem]">
          <span className="font-mono text-xs font-semibold text-accent/80 leading-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground/60 border border-border/40 px-1.5 py-0.5 rounded leading-none select-none">
            {type === "journal" ? "Journal" : "Conf"}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-sm leading-relaxed text-foreground/90 font-medium group-hover:text-foreground transition-colors duration-200">
            {item}
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        {doiUrl && (
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-8 px-3 text-xs gap-1.5 text-muted-foreground hover:text-accent hover:bg-accent/5 font-medium transition-all duration-200"
          >
            <a href={doiUrl} target="_blank" rel="noopener noreferrer">
              <span>DOI: {doiDisplay}</span>
            </a>
          </Button>
        )}
        
        {/* Copy Citation Button with feedback */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 px-3 text-xs gap-1.5 text-muted-foreground hover:text-accent hover:bg-accent/5 font-medium transition-all duration-200"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-500 transition-transform duration-200" />
              <span className="text-emerald-500 font-semibold animate-pulse">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy Citation</span>
            </>
          )}
        </Button>

        {/* Scholar Link */}
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="h-8 px-3 text-xs gap-1.5 text-muted-foreground hover:text-accent hover:bg-accent/5 font-medium transition-all duration-200 group/scholar"
        >
          <a href={scholarUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="size-3.5 transition-transform duration-200 group-hover/scholar:translate-x-0.5 group-hover/scholar:-translate-y-0.5" />
            Google Scholar
          </a>
        </Button>
      </div>
    </Card>
  );
}

function parseIPRItem(item: string) {
  const match = item.match(/"([^"]+)"/);
  const title = match ? match[1] : "";
  const titlePart = match ? match[0] : "";
  
  const titleIndex = item.indexOf(titlePart);
  let prefix = item.substring(0, titleIndex).trim();
  prefix = prefix.replace(/[:,\s]+$/, "");
  
  let suffix = item.substring(titleIndex + titlePart.length).trim();
  suffix = suffix.replace(/^[:,\s]+/, "");
  
  let coauthors = "";
  const coauthorsMatch = suffix.match(/\((with [^)]+)\)/);
  if (coauthorsMatch) {
    coauthors = coauthorsMatch[0];
    suffix = suffix.replace(coauthorsMatch[0], "").trim();
  }
  
  let number = "";
  const numberMatch = suffix.match(/(Application No\.\s*\d+|Indian Patent No\.\s*:\s*\d+|Patent\s*:\s*[A-Z0-9/-]+)/i);
  if (numberMatch) {
    number = numberMatch[0];
    suffix = suffix.replace(numberMatch[0], "").trim();
  }
  
  let metadata = suffix.trim();
  metadata = metadata.replace(/^[,\s]+|[,\s.]+$/g, "");

  return {
    status: prefix,
    title,
    number,
    metadata,
    coauthors,
  };
}

function getStatusBadges(statusText: string): string[] {
  const normalized = statusText.toLowerCase();
  const badges: string[] = [];
  
  if (normalized.includes("granted")) {
    badges.push("Granted");
  } else if (normalized.includes("software copyright") || normalized.includes("copyright")) {
    badges.push("Software Copyright");
  } else {
    if (normalized.includes("filled") || normalized.includes("filed")) {
      badges.push("Filed");
    }
    if (normalized.includes("hearing")) {
      badges.push("Hearing");
    }
    if (normalized.includes("request for examination")) {
      badges.push("Request for Examination");
    }
  }
  
  if (badges.length === 0 && statusText) {
    badges.push(statusText);
  }
  
  return badges;
}

function TimelineList({ items }: { items: string[] }) {
  const spacingClass = items.length <= 2 ? "space-y-12 py-4" : "space-y-6 py-2";

  return (
    <div className={`relative pl-6 border-l border-border/55 ml-2 ${spacingClass}`}>
      {items.map((item, index) => {
        const parsed = parseIPRItem(item);
        const badges = getStatusBadges(parsed.status);

        return (
          <div key={`${index}-${item.slice(0, 32)}`} className="relative group">
            {/* Timeline Dot (10-15% increased visibility) */}
            <div className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent/95 bg-background transition-colors duration-200 group-hover:bg-accent" />
            
            <div className="space-y-2">
              {/* Badges row */}
              <div className="flex flex-wrap gap-1.5">
                {badges.map((b) => (
                  <Badge key={b} variant="outline" className="text-[9px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded border-accent/25 text-accent bg-accent/5 select-none">
                    {b}
                  </Badge>
                ))}
              </div>

              {/* Title */}
              <h4 className="text-sm font-medium leading-relaxed text-foreground group-hover:text-accent transition-colors duration-200">
                &ldquo;{parsed.title}&rdquo;
              </h4>

              {/* Number and metadata */}
              <div className="space-y-1 text-xs text-muted-foreground/80 leading-normal pt-0.5">
                {parsed.number && (
                  <p className="text-xs text-muted-foreground/75 tracking-wide">
                    {parsed.number}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  {parsed.metadata && <span>{parsed.metadata}</span>}
                  {parsed.metadata && parsed.coauthors && <span className="text-muted-foreground/45 select-none">•</span>}
                  {parsed.coauthors && <span>{parsed.coauthors}</span>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineSection({ title, items, icon: Icon }: { title: string; items: string[]; icon: typeof Sparkles }) {
  return (
    <Card className="h-full border-border/30 bg-card/30 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-sm">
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

function ActivityDetailGrid({ items }: { items: DetailItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <Card key={`${item.title}-${item.meta ?? ""}`} className="h-full border border-border/30 bg-card/45 hover:border-accent/25 hover:bg-card/75 hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between gap-4 rounded-xl">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {item.status && (
                <Badge variant="outline" className="text-[10px] font-semibold uppercase tracking-wider bg-accent/5 border-accent/20 text-accent px-2.5 py-0.5 rounded select-none">
                  {item.status}
                </Badge>
              )}
            </div>
            
            {/* Title (Strongest element) */}
            <h4 className="text-sm font-medium leading-relaxed text-foreground group-hover:text-accent transition-colors duration-200">
              {item.title}
            </h4>
            
            {item.description && (
              <p className="text-xs leading-relaxed text-muted-foreground/80">
                {item.description}
              </p>
            )}
            
            {item.meta && (
              <p className="text-xs italic text-muted-foreground/60">
                {item.meta}
              </p>
            )}
          </div>
          {item.details?.length ? (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {item.details.map((detail) => (
                <span key={detail} className="inline-flex items-center rounded border border-border/40 bg-secondary/20 px-2 py-0.5 text-[10px] text-muted-foreground font-medium select-none">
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

function ActivityTimelineList({ items, limit, label }: { items: string[]; limit?: number; label: string }) {
  const spacingClass = items.length <= 2 ? "space-y-12 py-4" : "space-y-6 py-2";

  if (limit !== undefined) {
    return (
      <ExpandableList
        items={items}
        initialLimit={limit}
        label={label}
        listClassName={`relative pl-6 border-l border-border/55 ml-2 ${spacingClass}`}
        renderItem={(item, index) => (
          <div key={`${index}-${item.slice(0, 32)}`} className="relative group">
            {/* Timeline Dot (10-15% increased visibility) */}
            <div className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent/95 bg-background transition-colors duration-200 group-hover:bg-accent" />
            <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              {item}
            </p>
          </div>
        )}
      />
    );
  }

  return (
    <div className={`relative pl-6 border-l border-border/55 ml-2 ${spacingClass}`}>
      {items.map((item, index) => (
        <div key={`${index}-${item.slice(0, 32)}`} className="relative group">
          {/* Timeline Dot (10-15% increased visibility) */}
          <div className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent/95 bg-background transition-colors duration-200 group-hover:bg-accent" />
          <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors duration-200">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}

function ActivityTimelineSection({ title, items, icon: Icon, limit }: { title: string; items: string[]; icon: typeof Sparkles; limit?: number }) {
  return (
    <Card className="h-full border border-border/30 bg-card/30 backdrop-blur-sm p-6 rounded-xl hover:border-accent/25 hover:shadow-md transition-all duration-300 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex size-9 items-center justify-center rounded-lg border border-border/40 bg-secondary/30 text-accent shrink-0">
            <Icon className="size-4.5" />
          </div>
          <h3 className="font-serif text-lg font-semibold">{title}</h3>
        </div>
        <ActivityTimelineList items={items} limit={limit} label="Seminars" />
      </div>
    </Card>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-25% 0px -55% 0px" }
    );

    const sections = ["research", "publications", "ipr", "activities", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: "easeOut" as const,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: "easeOut" as const,
        delay: shouldReduceMotion ? 0 : 0.32,
      },
    },
  };

  const allPublications = [
    ...journals.map((item) => ({ item, type: "journal" as const })),
    ...conferences.map((item) => ({ item, type: "conference" as const })),
  ];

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
          <a href="#" className="font-serif text-lg font-semibold tracking-tight hover:text-accent transition-colors duration-200 flex items-center h-9">
            {profile.name}
          </a>
          
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map(([label, href]) => {
              const isActive = activeSection === href;
              return (
                <a
                  key={href}
                  href={`#${href}`}
                  className={`relative px-3 text-sm font-medium transition-colors duration-300 select-none flex items-center h-9 group ${
                    isActive ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{label}</span>
                  {/* Subtle bottom border/underline animation */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[1.5px] bg-accent transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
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
              <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {navItems.map(([label, href]) => {
                  const isActive = activeSection === href;
                  return (
                    <a
                      key={href}
                      href={`#${href}`}
                      onClick={() => setIsMenuOpen(false)}
                      className={`rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
                        isActive 
                          ? "bg-accent/5 text-accent" 
                          : "text-muted-foreground hover:bg-accent/5 hover:text-accent"
                      }`}
                    >
                      {label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section 
        className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 pt-16 pb-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8"
      >
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0 flex flex-col justify-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="outline" className="bg-transparent border-border/60 text-muted-foreground text-xs font-medium tracking-wide px-3 py-0.5 rounded-full select-none">
              {profile.scholar}
            </Badge>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="max-w-4xl font-serif text-5xl font-normal tracking-tight text-foreground md:text-7xl leading-[1.1] mb-6">
            {profile.name}
          </motion.h1>
          
          <motion.p variants={itemVariants} className="max-w-2xl text-xl leading-relaxed text-muted-foreground font-serif italic md:text-2xl mb-6">
            {profile.role}
          </motion.p>
          
          <motion.div variants={itemVariants} className="max-w-3xl border-l border-border/80 pl-5 mb-8 space-y-2">
            <p className="text-base leading-relaxed text-foreground/90">
              {profile.affiliation}
            </p>
            <p className="text-xs font-mono uppercase tracking-wide text-muted-foreground/60">
               {profile.department}
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            <Button 
              asChild 
              className="rounded-full font-medium transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/95 shadow-sm hover:shadow-md border border-transparent px-6 py-2.5 flex items-center gap-2 group cursor-pointer"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Contact
              </a>
            </Button>

            {/* Download CV (Future Integration - Marked Clearly) */}
            <Button 
              disabled
              variant="outline" 
              className="rounded-full font-medium border-border/60 text-muted-foreground/40 bg-muted/5 cursor-not-allowed select-none px-6 py-2.5 flex items-center gap-2"
              title="CV will be available soon"
            >
              <Download className="size-4" />
              <span>Download CV (Coming Soon)</span>
            </Button>

            <Button 
              asChild 
              variant="outline" 
              className="rounded-full font-medium transition-all duration-200 bg-background hover:bg-muted/30 border-border/80 hover:border-border shadow-sm hover:shadow-md px-6 py-2.5 flex items-center gap-2 group cursor-pointer"
            >
              <a href="#publications">
                <ExternalLink className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                Publications
              </a>
            </Button>
          </motion.div>

          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-x-12 border-t border-b border-border/60 py-8 w-full group/metrics"
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="group/metric flex flex-col gap-1.5 transition-colors duration-200 select-none">
                <span className="font-serif text-3xl font-normal text-foreground md:text-4xl transition-colors duration-300 group-hover/metric:text-accent">
                  {metric.value}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/75 transition-colors duration-300 group-hover/metric:text-muted-foreground/95">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="relative min-w-0 flex justify-center lg:justify-end"
        >
          <div className="relative p-2 rounded-2xl border border-border/40 bg-card shadow-md max-w-[380px] w-full">
            <div className="relative overflow-hidden rounded-xl bg-muted">
              <Image 
                src="/profile.jpg" 
                alt={`${profile.name} at an academic conference`} 
                width={1280} 
                height={1280} 
                priority 
                className="aspect-[4/5] object-cover object-center" 
              />
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 select-none opacity-40 hover:opacity-75 transition-opacity duration-300 pointer-events-none">
          <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Scroll
          </span>
          <div className="h-6 w-3.5 rounded-full border border-muted-foreground/30 flex justify-center p-1">
            <motion.div
              animate={shouldReduceMotion ? {} : {
                y: [0, 4, 0],
              }}
              transition={shouldReduceMotion ? {} : {
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-0.5 h-1 rounded-full bg-muted-foreground"
            />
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
        
        <div className="max-w-4xl mx-auto mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground/90 border-b border-border/20 pb-4">
          <span className="flex items-center gap-2 select-none">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <strong className="font-semibold text-foreground">{journals.length}</strong> Journal Publications
          </span>
          <span className="flex items-center gap-2 select-none">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <strong className="font-semibold text-foreground">{conferences.length}</strong> Conference Papers
          </span>
        </div>

        <div className="max-w-4xl mx-auto">
          <ExpandableList
            items={allPublications}
            initialLimit={6}
            label="Publications"
            listClassName="flex flex-col gap-4"
            renderItem={(pub, idx) => (
              <PublicationCard key={`${pub.type}-${idx}`} item={pub.item} index={idx} type={pub.type} />
            )}
          />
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
        <div className="space-y-10">
          <ActivityDetailGrid items={certifications} />
          <ActivityTimelineSection title="Faculty Development Programmes" items={fdps} icon={GraduationCap} />
          <ActivityTimelineSection title="Seminars, Webinar and Accomplishments" items={seminars} icon={Mic2} limit={4} />
          <ActivityTimelineSection title="Achievements" items={achievements} icon={Medal} />
          <div className="grid gap-8 lg:grid-cols-3">
            <ActivityTimelineSection title="Professional Membership" items={professionalMemberships} icon={Users} />
            <div className="lg:col-span-2">
              <ActivityTimelineSection title="Resource Person" items={resourcePerson} icon={BriefcaseBusiness} />
            </div>
          </div>
          <ActivityTimelineSection title="Extra-Curricular Activities" items={extraCurricular} icon={Sparkles} />
        </div>
      </MotionSection>

      <MotionSection id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Card className="border border-border/30 bg-card/50 backdrop-blur-sm p-6 md:p-8 shadow-sm rounded-xl hover:border-accent/25 hover:shadow-md transition-all duration-200">
          <CardContent className="grid gap-8 p-0 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl leading-none mb-3">Contact</h2>
                {/* Department (primary academic identity) */}
                <p className="text-base font-medium leading-relaxed text-foreground">
                  {profile.department}
                </p>
                {/* Institution (visually secondary) */}
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground/80">
                  {profile.affiliation}
                </p>
              </div>
              
              {/* External profile links group */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground/70 pt-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/45 select-none">Profiles:</span>
                <a 
                  href={`https://scholar.google.com/scholar?q=${encodeURIComponent(profile.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-200"
                >
                  Google Scholar
                </a>
                <span className="text-muted-foreground/30 select-none">•</span>
                <a 
                  href={`https://www.researchgate.net/search.Search.html?type=researcher&query=${encodeURIComponent(profile.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-200"
                >
                  ResearchGate
                </a>
                <span className="text-muted-foreground/30 select-none">•</span>
                <a 
                  href="https://orcid.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-200"
                >
                  ORCID
                </a>
                <span className="text-muted-foreground/30 select-none">•</span>
                <a 
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent hover:underline underline-offset-4 transition-colors duration-200"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            
            {/* Email: Strongest Call-to-action */}
            <Button 
              asChild 
              variant="default" 
              className="transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/95 shadow-sm hover:shadow-md cursor-pointer rounded-full font-medium px-6 py-2.5 h-11 flex items-center justify-center gap-2"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail className="size-4 shrink-0" />
                <span className="text-sm font-semibold tracking-wide">{profile.email}</span>
              </a>
            </Button>
          </CardContent>
        </Card>
      </MotionSection>

      <footer className="w-full border-t border-border/50 bg-background py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-xs md:text-sm text-muted-foreground/60 select-none">
          {/* Left Side: Single line copyright and title */}
          <div className="hover:text-foreground transition-colors duration-200 text-center md:text-left">
            <span>© 2026 {profile.name}</span>
            <span className="mx-2 text-muted-foreground/30 select-none">•</span>
            <span>Academic Portfolio</span>
          </div>

          {/* Right Side: Single line tech stack */}
          <div className="flex flex-wrap items-center justify-center hover:text-foreground transition-colors duration-200">
            <span>Built with Next.js</span>
            <span className="mx-1.5 text-muted-foreground/30 select-none">•</span>
            <span>Tailwind CSS</span>
            <span className="mx-1.5 text-muted-foreground/30 select-none">•</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
