import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap, Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * The landing page follows the Anti-AI UI Guide: no announcement pill, no
 * gradient headline, no feature tile grid, no invented stats, no fake
 * product screenshots, no slogan fragments. Features are a plain ledger,
 * the process is three numbered paragraphs because it is a real sequence,
 * and every claim below is something the product actually does.
 */

const FEATURES = [
  {
    title: 'Notes from your own material',
    desc: 'Upload a chapter as a PDF, DOCX or PPTX file, or photograph handwritten pages. ScholarMate reads the material and writes structured notes section by section, with the summary placed at the end where it belongs. Long documents are covered part by part, so a fifty page chapter does not collapse into a three page summary.',
  },
  {
    title: 'Quizzes that mark typed answers on meaning',
    desc: 'Questions come in three types: multiple choice, short answer, and conceptual or scenario based. When you type an answer in your own words, it is graded on what it means rather than matched word for word, and you are told what was right, what was missing, and why.',
  },
  {
    title: 'A weak areas list built from your attempts',
    desc: 'Every finished quiz scores the topics it covered. The weak areas page collects the topics where your marks are lowest, so revision starts from evidence instead of guesswork. From any weak topic you can generate a practice quiz or revision notes in one tap.',
  },
  {
    title: 'A study plan worked backwards from your exams',
    desc: 'Give the planner your subjects and exam dates and it lays out short daily sessions, weak topics first, with revision spaced before each exam. Sessions land on your schedule as ordinary tasks that you can move, complete, or delete.',
  },
  {
    title: 'Assessments for teachers, with answer keys',
    desc: 'A teacher pastes a syllabus or uploads material and gets a balanced quiz with an answer key and an explanation for every question. Published quizzes appear in the student hub, and the class insights view shows which topics the class is struggling with.',
  },
  {
    title: 'Handwriting and scanned pages read properly',
    desc: 'Photographs of handwritten notes and scanned textbook pages are transcribed before anything else happens, so the notes and quizzes are built from your actual pages rather than a guess at them.',
  },
];

const UPLOAD_GET = [
  {
    label: 'You upload',
    text: 'PDF, DOCX or PPTX files, or photos of handwritten and scanned pages. Several files can be combined, and you can untick chapters or limit the page range before generating.',
  },
  {
    label: 'You get',
    text: 'Structured notes with the summary at the end, quizzes in three question types with explanations, a weak areas list scored from your own attempts, and a day by day study plan built backwards from your exam dates.',
  },
];

const STEPS = [
  {
    title: 'Upload the material',
    desc: 'Attach the chapter, slides, or photographed pages you are studying from. If the file has chapters, you choose which ones to include, and you can limit generation to a page range.',
  },
  {
    title: 'Read the notes, then test yourself',
    desc: 'Notes are written section by section in plain wording. When you are ready, generate a quiz from the same material. Typed answers are marked on meaning, with feedback on what was missing.',
  },
  {
    title: 'Revise what the attempts expose',
    desc: 'Your attempts score every topic. The weak areas page ranks them, and the study planner turns the weakest topics into scheduled sessions before your exam date.',
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className={`grid shrink-0 place-items-center rounded-xl bg-primary text-white ${compact ? 'size-8' : 'size-9'}`}>
        <GraduationCap className={compact ? 'size-4' : 'size-5'} />
      </span>
      <span className={`font-headline font-bold tracking-tight ${compact ? 'text-lg' : 'text-xl'}`}>
        Scholar<span className="text-primary">Mate</span>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#what-it-does" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">What it does</Link>
            <Link href="#how" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">How it works</Link>
            <Link href="/student" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Student Hub</Link>
            <Link href="/teacher" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Teacher Hub</Link>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Button variant="ghost" asChild><Link href="/login">Sign in</Link></Button>
            <Button className="rounded-xl" asChild>
              <Link href="/register">Create account</Link>
            </Button>
          </div>
          <div className="md:hidden">
            <ThemeToggle />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl md:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <SheetHeader><SheetTitle className="text-left font-headline">Menu</SheetTitle></SheetHeader>
              <div className="mt-6 flex flex-col gap-1">
                {[
                  { href: '#what-it-does', label: 'What it does' },
                  { href: '#how', label: 'How it works' },
                  { href: '/student', label: 'Student Hub' },
                  { href: '/teacher', label: 'Teacher Hub' },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-muted">
                    {l.label}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                  <Button variant="outline" asChild><Link href="/login">Sign in</Link></Button>
                  <Button asChild><Link href="/register">Create account</Link></Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
          <div className="max-w-3xl">
            <h1 className="font-headline text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
              Your course material, turned into notes and quizzes worth revising from
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              ScholarMate is a study assistant for students and teachers. You upload the
              material you already study from, and it writes structured notes, generates
              quizzes that mark typed answers on meaning, tracks the topics where your
              marks are lowest, and plans your revision backwards from your exam dates.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 rounded-xl px-7 text-base font-semibold" asChild>
                <Link href="/register?role=student">Create a student account</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 rounded-xl bg-card px-7 text-base font-semibold" asChild>
                <Link href="/register?role=teacher">Create a teacher account</Link>
              </Button>
            </div>
          </div>

          <dl className="mt-14 grid gap-0 border-t border-border sm:grid-cols-2">
            {UPLOAD_GET.map((row) => (
              <div key={row.label} className="border-b border-border py-6 sm:pr-10">
                <dt className="font-headline text-base font-bold">{row.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{row.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="what-it-does" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
          <h2 className="font-headline text-3xl font-bold tracking-tight">What ScholarMate does with your material</h2>
          <div className="mt-8 border-t border-border">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="grid gap-2 border-b border-border py-7 md:grid-cols-[280px_1fr] md:gap-10">
                <h3 className="font-headline text-lg font-bold leading-snug">{feature.title}</h3>
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="scroll-mt-20 border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tight">What happens after you upload a chapter</h2>
            <ol className="mt-8 max-w-3xl space-y-7">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-headline text-lg font-bold text-accent">{index + 1}.</span>
                  <div>
                    <h3 className="font-headline text-lg font-bold">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl bg-[#0a1a38] p-8 text-white sm:p-10">
              <h2 className="font-headline text-2xl font-bold">If you are a student</h2>
              <p className="mt-3 max-w-md leading-relaxed text-white/75">
                Your notes, quizzes, attempts and schedule live under your own account.
                Start with one chapter and see the weak areas list fill in as you practice.
              </p>
              <Link href="/register?role=student" className="mt-6 inline-flex items-center font-semibold text-white underline decoration-accent decoration-2 underline-offset-4">
                Create a student account <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
              <h2 className="font-headline text-2xl font-bold">If you are a teacher</h2>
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

      <footer className="border-t border-border bg-card">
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
