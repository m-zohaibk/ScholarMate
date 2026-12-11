import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  FileText,
  GraduationCap,
  ListChecks,
  Menu,
  PenLine,
  ScanText,
  Sparkles,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * Modern theme pass (2026-12-11), researched against current product UI:
 * floating liquid glass navigation, an aurora hero in brand colors only,
 * oversized tight type, a bento feature grid with small honest product
 * fragments, and scroll driven reveals. The copy stays specific and every
 * claim is something the product actually does. Sample fragments are
 * labelled as examples.
 */

const FEATURES = [
  {
    icon: FileText,
    title: 'Notes from your own material',
    desc: 'Upload a chapter as a PDF, DOCX or PPTX file, or photograph handwritten pages. Notes are written section by section with the summary at the end, and long documents are covered part by part, so a fifty page chapter does not collapse into a three page summary.',
    span: 'lg:col-span-3',
  },
  {
    icon: ListChecks,
    title: 'Quizzes that mark typed answers on meaning',
    desc: 'Multiple choice, short answer, and conceptual questions. A typed answer is graded on what it means, with feedback on what was right and what was missing.',
    span: 'lg:col-span-3',
  },
  {
    icon: BarChart3,
    title: 'Weak areas from your attempts',
    desc: 'Every finished quiz scores its topics. Revision starts from the topics where your marks are lowest, not from guesswork.',
    span: 'lg:col-span-2',
  },
  {
    icon: CalendarRange,
    title: 'A plan worked backwards from exams',
    desc: 'Subjects and exam dates become short daily sessions, weak topics first, with revision spaced before each exam.',
    span: 'lg:col-span-2',
  },
  {
    icon: ScanText,
    title: 'Handwriting read properly',
    desc: 'Photographed handwritten notes and scanned pages are transcribed first, so everything is built from your actual pages.',
    span: 'lg:col-span-2',
  },
  {
    icon: PenLine,
    title: 'Assessments for teachers, with answer keys',
    desc: 'Paste a syllabus or upload material and get a balanced quiz with an answer key and an explanation for every question. Published quizzes appear in the student hub, and class insights show which topics the class is struggling with.',
    span: 'lg:col-span-6',
  },
];

const STEPS = [
  {
    title: 'Upload the material',
    desc: 'Attach the chapter, slides, or photographed pages you are studying from. Choose which chapters to include, or limit generation to a page range.',
  },
  {
    title: 'Read the notes, then test yourself',
    desc: 'Notes are written section by section in plain wording. Generate a quiz from the same material and get typed answers marked on meaning.',
  },
  {
    title: 'Revise what the attempts expose',
    desc: 'Attempts score every topic. The weak areas page ranks them, and the planner turns the weakest topics into scheduled sessions before your exam.',
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0a1a38] text-white shadow-[0_10px_24px_-12px_rgb(37_99_235/0.8)] ${compact ? 'size-8' : 'size-9'}`}>
        <GraduationCap className={compact ? 'size-4' : 'size-5'} />
      </span>
      <span className={`font-headline font-bold tracking-tight ${compact ? 'text-lg' : 'text-xl'}`}>
        Scholar<span className="text-primary">Mate</span>
      </span>
    </Link>
  );
}

/** Small honest fragments of the real product, labelled as an example. */
function ProductPreview() {
  return (
    <div className="glass reveal relative rounded-[28px] p-5 sm:p-6" aria-label="Example of ScholarMate output">
      <div className="flex items-center justify-between gap-3">
        <p className="font-headline text-sm font-bold">Chapter 4, Photosynthesis</p>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">Example</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <FileText className="size-3.5 text-primary" /> Notes
          </p>
          <ul className="mt-3 space-y-2 text-[13px] leading-snug">
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" /> Light reactions, section by section</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" /> Calvin cycle with key terms</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" /> Summary placed at the end</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <ListChecks className="size-3.5 text-primary" /> Answer marking
          </p>
          <p className="mt-3 text-[13px] leading-snug text-muted-foreground">
            Your answer covered ATP production. Add where NADPH is used to earn the last mark.
          </p>
          <p className="mt-2 inline-flex rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">Partially correct, half marks</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <BarChart3 className="size-3.5 text-primary" /> Weak areas
          </p>
          <div className="mt-3 space-y-2.5 text-[12px] font-medium">
            {[
              { label: 'Calvin cycle', value: 38 },
              { label: 'Light reactions', value: 64 },
              { label: 'Leaf structure', value: 86 },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between"><span>{row.label}</span><span className="text-muted-foreground">{row.value}%</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${row.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <CalendarRange className="size-3.5 text-primary" /> Study plan
          </p>
          <ul className="mt-3 space-y-2 text-[13px] leading-snug">
            <li className="flex justify-between gap-2"><span>Today, Calvin cycle practice</span><span className="shrink-0 text-muted-foreground">25 min</span></li>
            <li className="flex justify-between gap-2"><span>Tomorrow, mixed quiz</span><span className="shrink-0 text-muted-foreground">20 min</span></li>
            <li className="flex justify-between gap-2"><span>Friday, full revision</span><span className="shrink-0 text-muted-foreground">40 min</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* Floating liquid glass navigation */}
      <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div className="glass flex h-16 items-center justify-between rounded-2xl px-4 sm:px-5">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#what-it-does" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">What it does</Link>
            <Link href="#how" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">How it works</Link>
            <Link href="/student" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Student Hub</Link>
            <Link href="/teacher" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Teacher Hub</Link>
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Button variant="ghost" asChild><Link href="/login">Sign in</Link></Button>
            <Button className="btn-brand rounded-xl text-white" asChild>
              <Link href="/register">Create account</Link>
            </Button>
          </div>
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <details className="group relative">
              <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-xl hover:bg-muted [&::-webkit-details-marker]:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </summary>
              <div className="glass absolute right-0 top-[calc(100%+10px)] w-64 rounded-2xl p-2">
                {[
                  { href: '#what-it-does', label: 'What it does' },
                  { href: '#how', label: 'How it works' },
                  { href: '/student', label: 'Student Hub' },
                  { href: '/teacher', label: 'Teacher Hub' },
                  { href: '/login', label: 'Sign in' },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-muted">
                    {l.label}
                  </Link>
                ))}
                <Button className="btn-brand mt-2 w-full rounded-xl text-white" asChild>
                  <Link href="/register">Create account</Link>
                </Button>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        {/* Aurora hero */}
        <section className="aurora relative overflow-hidden">
          <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-[13px] font-semibold text-primary">
                <Sparkles className="size-3.5" /> Smart Academic Assistant System
              </p>
              <h1 className="mt-6 font-headline text-[42px] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[68px]">
                Your course material, turned into{' '}
                <span className="text-brand-gradient">notes and quizzes</span>{' '}
                worth revising from
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                ScholarMate is a study assistant for students and teachers. You upload the
                material you already study from, and it writes structured notes, generates
                quizzes that mark typed answers on meaning, tracks the topics where your
                marks are lowest, and plans your revision backwards from your exam dates.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="btn-brand h-12 rounded-xl px-7 text-base font-semibold text-white" asChild>
                  <Link href="/register?role=student">Create a student account <ArrowRight className="ml-2 size-4" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 rounded-xl bg-card/70 px-7 text-base font-semibold backdrop-blur" asChild>
                  <Link href="/register?role=teacher">Create a teacher account</Link>
                </Button>
              </div>
              <dl className="mt-10 grid max-w-xl gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-headline font-bold">You upload</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">PDF, DOCX or PPTX files, or photos of handwritten and scanned pages. Untick chapters or limit the page range first.</dd>
                </div>
                <div>
                  <dt className="font-headline font-bold">You get</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">Structured notes, three question types with explanations, weak areas from your attempts, and a day by day plan.</dd>
                </div>
              </dl>
            </div>
            <ProductPreview />
          </div>
        </section>

        {/* Bento features */}
        <section id="what-it-does" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <div className="reveal max-w-2xl">
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">What ScholarMate does with your material</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              One upload feeds the whole loop: notes to read, quizzes to test yourself,
              attempts that expose weak topics, and a plan that schedules the revision.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {FEATURES.map((feature) => (
              <article key={feature.title} className={`bento reveal rounded-[26px] p-6 sm:p-7 ${feature.span}`}>
                <span className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-headline text-lg font-bold leading-snug">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="how" className="scroll-mt-24 border-y border-border bg-card/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 className="reveal font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">What happens after you upload a chapter</h2>
            <ol className="relative mt-10 grid gap-4 md:grid-cols-3">
              <span className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" aria-hidden="true" />
              {STEPS.map((step, index) => (
                <li key={step.title} className="bento reveal relative rounded-[26px] p-6 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#0a1a38] font-headline text-lg font-extrabold text-white shadow-[0_12px_26px_-12px_rgb(37_99_235/0.8)]">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-headline text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Student and teacher */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="reveal relative overflow-hidden rounded-[28px] bg-[#0a1a38] p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#2563eb]/40 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-[#e8b33c]/20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <h2 className="font-headline text-2xl font-extrabold">If you are a student</h2>
                <p className="mt-3 max-w-md leading-relaxed text-white/75">
                  Your notes, quizzes, attempts and schedule live under your own account.
                  Start with one chapter and see the weak areas list fill in as you practice.
                </p>
                <Link href="/register?role=student" className="mt-6 inline-flex items-center font-semibold text-white underline decoration-[#e8b33c] decoration-2 underline-offset-4">
                  Create a student account <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            </div>
            <div className="bento reveal rounded-[28px] p-8 sm:p-10">
              <h2 className="font-headline text-2xl font-extrabold">If you are a teacher</h2>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                Build a quiz from your syllabus, check the answer key, and publish it to the
                student hub. Class insights then show which topics your students are missing.
              </p>
              <Link href="/register?role=teacher" className="mt-6 inline-flex items-center font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4">
                Create a teacher account <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
          <Logo compact />
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link href="#what-it-does" className="hover:text-foreground">What it does</Link>
            <Link href="#how" className="hover:text-foreground">How it works</Link>
            <Link href="/student" className="hover:text-foreground">Student Hub</Link>
            <Link href="/teacher" className="hover:text-foreground">Teacher Hub</Link>
          </nav>
          <p className="text-xs text-muted-foreground">© 2026 ScholarMate, Smart Academic Assistant System</p>
        </div>
      </footer>
    </div>
  );
}
