import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense, ViewTransition } from 'react'
import { Gallery } from '@/components/home/Gallery'
import { Terminal, type TerminalPull } from '@/components/home/Terminal'
import { SpiralGlyph } from '@/components/shell/SpiralGlyph'
import { projects } from '@/content/projects'
import { getDictionary, isLocale, type Dictionary, type Locale } from '@/i18n/dictionaries'
import { getPulls, type Pull } from '@/lib/github'
import { contactEmail, githubUrl } from '@/lib/site'

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)

  return (
    <>
      <Suspense fallback={<Hero lang={lang} dict={dict.hero} pulls={[]} counts={{ merged: 0, open: 0 }} />}>
        <HeroWithPulls lang={lang} dict={dict.hero} />
      </Suspense>
      <Work lang={lang} dict={dict.work} />
      <Suspense fallback={<UpstreamShell dict={dict.upstream} />}>
        <Upstream lang={lang} dict={dict.upstream} />
      </Suspense>
      <Process dict={dict.process} />
      <Contact dict={dict.contact} />
    </>
  )
}

// Newest merge first. GitHub gives the merge dates; without them (the offline
// snapshot) the order of pullNotes stands in, where new entries go last.
function recentlyMerged(pulls: Pull[]): TerminalPull[] {
  return pulls
    .map((pull, index) => ({ pull, index }))
    .filter(({ pull }) => pull.state === 'merged')
    .toSorted((a, b) => (b.pull.mergedAt ?? '').localeCompare(a.pull.mergedAt ?? '') || b.index - a.index)
    .slice(0, 6)
    .map(({ pull }) => ({ repo: pull.repo, number: pull.number, title: pull.title, url: pull.url }))
}

async function HeroWithPulls({ lang, dict }: { lang: Locale; dict: Dictionary['hero'] }) {
  const pulls = await getPulls()
  const counts = {
    merged: pulls.filter((pull) => pull.state === 'merged').length,
    open: pulls.filter((pull) => pull.state === 'open').length,
  }
  return <Hero lang={lang} dict={dict} pulls={recentlyMerged(pulls)} counts={counts} />
}

// The name is the answer to whoami in a shell, and the seashell turns beside it.
function Hero({
  lang,
  dict,
  pulls,
  counts,
}: {
  lang: Locale
  dict: Dictionary['hero']
  pulls: TerminalPull[]
  counts: { merged: number; open: number }
}) {
  return (
    <section
      data-shell="nacre"
      className="relative flex min-h-dvh items-end px-5 pt-[40vh] pb-10 md:items-center md:px-8 md:pt-28 md:pb-16"
    >
      <div className="mx-auto grid w-full max-w-6xl min-w-0 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <Terminal lang={lang} dict={dict} pulls={pulls} counts={counts} githubUrl={githubUrl} email={contactEmail} />
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-5">
            <a
              href="#work"
              className="rounded-full bg-nacre px-7 py-3.5 font-medium text-abyss transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              {dict.cta}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-nacre/25 px-7 py-3.5 text-nacre transition-colors hover:border-iris/70"
            >
              {dict.contact}
            </a>
            <p className="flex items-center gap-2.5 text-sm text-mist md:ml-4">
              <span aria-hidden className="size-2 rounded-full bg-iris" />
              {dict.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  id,
  title,
  intro,
  className = 'mb-14 md:mb-20',
}: {
  id?: string
  title: string
  intro: string
  className?: string
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 id={id} className="display text-[clamp(2.75rem,7vw,5.5rem)] font-bold">
        {title}
      </h2>
      <p className="mt-6 text-lg text-mist">{intro}</p>
    </div>
  )
}

function Work({ lang, dict }: { lang: Locale; dict: Dictionary['work'] }) {
  return (
    <section id="work" data-shell="work" tabIndex={-1} className="scroll-mt-20 py-28 outline-none">
      <Gallery
        slugs={projects.map((project) => project.slug)}
        labelledBy="work-heading"
        labels={{ previous: dict.previous, next: dict.next }}
        header={<SectionHeading id="work-heading" title={dict.heading} intro={dict.intro} className="" />}
      >
        {projects.map((project) => (
          <li key={project.slug} className="w-[84vw] shrink-0 snap-start sm:w-[min(64vw,46rem)]">
            {/* The screenshot repeats the case study link for the pointer; keyboards use the button below. */}
            <Link
              href={`/${lang}/work/${project.slug}`}
              tabIndex={-1}
              aria-hidden
              className="group block overflow-hidden rounded-2xl border border-nacre/10"
            >
              <ViewTransition name={`shot-${project.slug}`}>
                <Image
                  src={project.image.src}
                  width={project.image.width}
                  height={project.image.height}
                  alt=""
                  sizes="(min-width: 640px) 64vw, 84vw"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </ViewTransition>
            </Link>
            <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <ViewTransition name={`title-${project.slug}`}>
                <h3 className="display w-fit text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold">{project.name}</h3>
              </ViewTransition>
              <p className="text-sm text-mist">{project.stack.slice(0, 4).join(', ')}</p>
            </div>
            <p className="mt-3 max-w-[42ch] text-lg text-nacre/90">{project.tagline[lang]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/work/${project.slug}`}
                className="rounded-full bg-nacre px-6 py-3 font-medium text-abyss transition-transform hover:scale-[1.03]"
              >
                {dict.caseStudy}
              </Link>
              <a
                href={project.demoUrl}
                className="rounded-full border border-nacre/25 px-6 py-3 text-nacre transition-colors hover:border-iris/70"
              >
                {dict.demo}
              </a>
            </div>
          </li>
        ))}
      </Gallery>
    </section>
  )
}

const stateStyle: Record<Pull['state'], string> = {
  merged: 'bg-lilac/15 text-lilac',
  open: 'bg-iris/12 text-iris',
  closed: 'bg-mist/15 text-mist',
}

const stateRank: Record<Pull['state'], number> = { merged: 0, open: 1, closed: 2 }

const formatStars = (stars: number, lang: Locale) =>
  new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 }).format(stars)

type RepoGroup = { repo: string; stars: number; pulls: Pull[]; merged: number; open: number }

// The projects with the most work get a full row; the rest fold into a
// short one-line list behind a button, so the section doesn't run on forever.
const featuredCount = 6

// The projects with the most accepted work come first; inside one, accepted
// pull requests come before the ones still in review, newest first.
function groupByRepo(pulls: Pull[]): RepoGroup[] {
  const groups = new Map<string, Pull[]>()
  for (const pull of pulls) groups.set(pull.repo, [...(groups.get(pull.repo) ?? []), pull])

  return [...groups.entries()]
    .map(([repo, repoPulls]) => ({
      repo,
      stars: repoPulls[0].stars,
      pulls: repoPulls.toSorted((a, b) => stateRank[a.state] - stateRank[b.state] || b.number - a.number),
      merged: repoPulls.filter((pull) => pull.state === 'merged').length,
      open: repoPulls.filter((pull) => pull.state === 'open').length,
    }))
    .toSorted((a, b) => b.merged - a.merged || b.open - a.open || b.stars - a.stars)
}

function UpstreamShell({
  dict,
  marquee,
  children,
}: {
  dict: Dictionary['upstream']
  marquee?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section id="upstream" data-shell="upstream" tabIndex={-1} className="scroll-mt-20 py-28 outline-none">
      {marquee}
      <div className="mt-20 px-5 md:mt-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title={dict.heading} intro={dict.intro} />
          {children}
        </div>
      </div>
    </section>
  )
}

// The projects I've sent fixes to, drifting past on a pale band. It repeats
// the list below, so screen readers skip it; it holds still on hover and
// for anyone who prefers less motion.
function Marquee({ names }: { names: string[] }) {
  const run = () => (
    <ul className="flex shrink-0 items-center">
      {names.map((name) => (
        <li key={name} className="flex items-center">
          <span className="px-6 md:px-9">{name}</span>
          <SpiralGlyph className="size-[0.7em] text-lilac" />
        </li>
      ))}
    </ul>
  )
  return (
    <div aria-hidden className="marquee overflow-hidden bg-nacre py-4 text-abyss md:py-5">
      <div
        className="marquee-track display flex w-max text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold"
        style={{ '--marquee-duration': `${names.length * 5}s` } as React.CSSProperties}
      >
        {run()}
        {run()}
      </div>
    </div>
  )
}

async function Upstream({ lang, dict }: { lang: Locale; dict: Dictionary['upstream'] }) {
  const pulls = await getPulls()
  const groups = groupByRepo(pulls)
  const featured = groups.slice(0, featuredCount)
  const rest = groups.slice(featuredCount)
  const stats = [
    { value: pulls.filter((pull) => pull.state === 'merged').length, label: dict.stats.merged },
    { value: pulls.filter((pull) => pull.state === 'open').length, label: dict.stats.open },
    { value: groups.length, label: dict.stats.projects },
    { value: formatStars(groups.reduce((sum, group) => sum + group.stars, 0), lang), label: dict.stats.stars },
  ]
  const counts = (group: RepoGroup) =>
    [
      group.merged > 0 && `${group.merged} ${dict.count.merged[group.merged === 1 ? 0 : 1]}`,
      group.open > 0 && `${group.open} ${dict.count.open[group.open === 1 ? 0 : 1]}`,
    ]
      .filter(Boolean)
      .join(', ')

  return (
    <UpstreamShell dict={dict} marquee={<Marquee names={groups.map((group) => group.repo.split('/')[1])} />}>
      <dl className="mb-16 grid grid-cols-2 gap-x-8 gap-y-10 md:mb-24 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-3">
            <dt className="max-w-[20ch] text-sm leading-snug text-mist">{stat.label}</dt>
            <dd className="display gradient-text order-first text-[clamp(3.75rem,10vw,7.5rem)] font-extrabold">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="border-t border-nacre/10">
        {featured.map((group) => (
          <RepoRow key={group.repo} group={group} lang={lang} dict={dict} counts={counts(group)} />
        ))}
      </ul>

      {rest.length > 0 && (
        <details className="group/more">
          <summary className="mt-10 inline-flex cursor-pointer list-none items-center gap-3 rounded-full border border-nacre/25 px-6 py-3 text-nacre transition-colors hover:border-iris/70 [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">{dict.more[rest.length === 1 ? 0 : 1].replace('{n}', String(rest.length))}</span>
            <span className="hidden group-open/more:inline">{dict.less}</span>
            <span
              aria-hidden
              className="text-lg leading-none text-mist transition-transform group-open/more:rotate-45 motion-reduce:transition-none"
            >
              +
            </span>
          </summary>
          <ul className="mt-8 border-t border-nacre/10">
            {rest.map((group) => (
              <RepoRow key={group.repo} group={group} lang={lang} dict={dict} counts={counts(group)} compact />
            ))}
          </ul>
        </details>
      )}
    </UpstreamShell>
  )
}

function RepoRow({
  group,
  lang,
  dict,
  counts,
  compact = false,
}: {
  group: RepoGroup
  lang: Locale
  dict: Dictionary['upstream']
  counts: string
  compact?: boolean
}) {
  const [owner, name] = group.repo.split('/')
  const label = { merged: dict.merged, open: dict.open, closed: dict.closed }

  return (
    <li className="border-b border-nacre/10">
      <details className="group/repo">
        <summary
          className={`group/summary grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)_auto] [&::-webkit-details-marker]:hidden ${compact ? 'gap-y-2 py-4' : 'gap-y-3 py-6'}`}
        >
          {compact ? (
            <p className="min-w-0 break-words">
              <span className="text-lg font-semibold transition-colors group-hover/summary:text-iris">{name}</span>
              <span className="ml-3 text-sm text-mist">
                {owner}, {formatStars(group.stars, lang)} {dict.stars}
              </span>
            </p>
          ) : (
            <div className="min-w-0">
              <p className="display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold break-words transition-colors group-hover/summary:text-iris">
                {name}
              </p>
              <p className="mt-1.5 text-sm text-mist">
                {owner}, {formatStars(group.stars, lang)} {dict.stars}
              </p>
            </div>
          )}
          <span
            aria-hidden
            className={`col-start-2 row-start-1 leading-none text-mist transition-transform group-open/repo:rotate-45 md:col-start-4 motion-reduce:transition-none ${compact ? 'text-xl' : 'text-2xl'}`}
          >
            +
          </span>
          <div
            aria-hidden
            className={`col-span-2 flex flex-wrap gap-1.5 md:col-span-1 ${compact ? 'max-md:hidden' : ''}`}
          >
            {group.pulls.map((pull) => (
              <span key={pull.number} className={`pearl pearl-${pull.state}`} />
            ))}
          </div>
          <p className="col-span-2 text-sm text-nacre/80 md:col-span-1">{counts}</p>
        </summary>

        <ul className={`flex flex-col md:pl-[8%] ${compact ? 'gap-6 pt-1 pb-8' : 'gap-8 pt-2 pb-10'}`}>
          {group.pulls.map((pull) => (
            <li key={pull.number}>
              <a href={pull.url} className="group/pull block max-w-[72ch]">
                <p className="flex flex-wrap items-center gap-3">
                  <span className="display text-xl font-semibold transition-colors group-hover/pull:text-iris">
                    #{pull.number}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${stateStyle[pull.state]}`}>
                    {label[pull.state]}
                  </span>
                </p>
                <p className="mt-3 text-nacre/90">{pull.summary[lang]}</p>
                <p className="mt-2 font-mono text-sm break-words text-mist">{pull.title}</p>
                <span className="sr-only">{dict.viewPr}</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </li>
  )
}

function Process({ dict }: { dict: Dictionary['process'] }) {
  return (
    <section
      id="process"
      data-shell="process"
      tabIndex={-1}
      className="scroll-mt-20 px-5 py-20 outline-none md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12 md:gap-10">
        <h2 className="display text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold md:col-span-4">{dict.heading}</h2>
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-8">
          {dict.steps.map((step, index) => (
            <li key={step.title} className="border-t border-nacre/12 pt-5">
              <div className="flex items-baseline gap-3">
                <span className="display text-2xl font-bold text-lilac">{index + 1}</span>
                <h3 className="text-lg leading-snug font-semibold">{step.title}</h3>
              </div>
              <p className="mt-2.5 max-w-[46ch] text-mist">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contact({ dict }: { dict: Dictionary['contact'] }) {
  const mail = contactEmail
    ? { href: `mailto:${contactEmail}`, command: 'mail', target: contactEmail }
    : { href: githubUrl, command: 'open', target: githubUrl.replace('https://', '') }

  return (
    <section
      id="contact"
      data-shell="contact"
      tabIndex={-1}
      className="scroll-mt-20 px-5 py-28 outline-none md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(4.5rem,15vw,12rem)] font-extrabold">{dict.heading}</h2>
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <p className="max-w-[46ch] text-lg text-mist md:col-span-6">
            <span className="text-nacre">{dict.lead}</span> {dict.body}
          </p>
          <div className="flex flex-col items-start gap-7 md:col-span-6 md:items-end">
            <a
              href={githubUrl}
              className="rounded-full bg-nacre px-8 py-4 text-lg font-medium text-abyss transition-transform hover:scale-[1.03]"
            >
              {dict.github}
            </a>
            {/* Without an address the line points to GitHub too, so it stays out of the tab
                order and the accessibility tree. */}
            <a
              href={mail.href}
              {...(contactEmail ? {} : { tabIndex: -1, 'aria-hidden': true })}
              className="group font-mono text-sm text-mist md:text-base"
            >
              <span className="text-iris">~</span> $ {mail.command}{' '}
              <span className="text-nacre underline decoration-mist/40 underline-offset-4 group-hover:decoration-iris">
                {mail.target}
              </span>
              <span
                aria-hidden
                className="t-cursor ml-1.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-nacre/80"
              />
              {contactEmail && <span className="sr-only">{dict.email}</span>}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
