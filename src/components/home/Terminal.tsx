'use client'

import { useRouter } from 'next/navigation'
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import type { Dictionary, Locale } from '@/i18n/dictionaries'

export type TerminalPull = { repo: string; number: number; title: string; url: string }

type Tone = 'plain' | 'muted' | 'accent' | 'id'
type Segment = { text: string; tone?: Tone; href?: string }
type Line = Segment[]
type Entry = { id: number; command: string; lines: Line[] }

type Props = {
  lang: Locale
  dict: Dictionary['hero']
  // Most recently merged first. The intro prints three (two on a phone); ls pr prints them all.
  pulls: TerminalPull[]
  counts: { merged: number; open: number }
  githubUrl: string
  email: string
}

const sectionIds = ['work', 'upstream', 'process', 'contact'] as const
type SectionId = (typeof sectionIds)[number]

// Names "open" understands in both languages.
const aliases: Record<SectionId, string[]> = {
  work: ['projects', 'progetti', 'work', 'lavori'],
  upstream: ['open-source', 'opensource', 'open source', 'upstream', 'pr'],
  process: ['method', 'metodo', 'process'],
  contact: ['contact', 'contacts', 'contatti'],
}

const toneClass: Record<Tone, string> = {
  plain: 'text-nacre/90',
  muted: 'text-mist',
  accent: 'text-iris',
  id: 'text-lilac',
}

// Typing runs once per visit. Coming back from a case study shows the
// finished screen straight away instead of typing it all again.
const typedKey = 'dodoshell:typed'
const subscribe = () => () => {}
const readTyped = () => sessionStorage.getItem(typedKey) === '1'

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match))

const shortRepo = (repo: string) => repo.split('/')[1] ?? repo

function pullLine(pull: TerminalPull): Line {
  return [
    { text: `#${pull.number}`, tone: 'id', href: pull.url },
    { text: ` ${shortRepo(pull.repo)}`, tone: 'plain', href: pull.url },
    { text: ` ${pull.title}`, tone: 'muted', href: pull.url },
  ]
}

const lineText = (line: Line) => line.map((segment) => segment.text).join('')

// Timing of the intro, in seconds. The commands are typed, their output appears at once.
const typeSpeed = { whoami: 0.06, log: 0.024 }
const timing = (() => {
  const whoami = 0.35
  const name = whoami + 6 * typeSpeed.whoami + 0.2
  const role = name + 0.45
  const log = role + 0.45
  const output = log + 36 * typeSpeed.log + 0.25
  const prompt = output + 0.4
  return { whoami, name, role, log, output, prompt }
})()

const at = (seconds: number, chars?: number, speed?: number) =>
  ({ '--d': `${seconds}s`, ...(chars ? { '--n': chars, '--t': `${chars * (speed ?? 0)}s` } : {}) }) as CSSProperties

function Prompt() {
  return (
    <span aria-hidden className="select-none">
      <span className="text-iris">~</span> <span className="text-mist">$</span>{' '}
    </span>
  )
}

// A line that is one link (a pull request) stays on one line and is cut with an
// ellipsis; anything else wraps, so help and replies stay readable on a phone.
function Output({ line, className = '', style }: { line: Line; className?: string; style?: CSSProperties }) {
  const href = line.every((segment) => segment.href === line[0]?.href) ? line[0]?.href : undefined
  const content = line.map((segment, index) =>
    href || !segment.href ? (
      <span key={index} className={toneClass[segment.tone ?? 'plain']}>
        {segment.text}
      </span>
    ) : (
      <a
        key={index}
        href={segment.href}
        className={`${toneClass[segment.tone ?? 'plain']} underline decoration-mist/40 underline-offset-4 hover:decoration-iris`}
      >
        {segment.text}
      </a>
    ),
  )
  return (
    <p className={`${href ? 'truncate' : 'break-words whitespace-pre-wrap'} ${className}`} style={style}>
      {href ? (
        <a href={href} className="decoration-mist/50 underline-offset-4 hover:underline">
          {content}
        </a>
      ) : (
        content
      )}
    </p>
  )
}

export function Terminal({ lang, dict, pulls, counts, githubUrl, email }: Props) {
  const t = dict.terminal
  const router = useRouter()
  const inputId = useId()
  const input = useRef<HTMLInputElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const nextId = useRef(0)
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [entries, setEntries] = useState<Entry[]>([])
  const [announcement, setAnnouncement] = useState('')
  const [recall, setRecall] = useState<number | null>(null)
  const typed = useSyncExternalStore(subscribe, readTyped, () => false)

  // Only the real screen counts as seen, not the placeholder shown while GitHub answers.
  useEffect(() => {
    if (pulls.length) sessionStorage.setItem(typedKey, '1')
  }, [pulls.length])

  useEffect(() => {
    const scroller = body.current
    if (scroller && entries.length) scroller.scrollTop = scroller.scrollHeight
  }, [entries])

  const sectionNames = (id: SectionId) => [t.sections[id], ...aliases[id]]

  function goTo(id: SectionId) {
    const section = document.getElementById(id)
    if (!section) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    section.focus({ preventScroll: true })
  }

  function run(raw: string): Line[] {
    const command = raw.trim().replace(/\s+/g, ' ')
    const [name = '', ...args] = command.toLowerCase().split(' ')
    const argument = args.join(' ')

    switch (name) {
      case '':
        return []
      case 'help':
      case 'man':
      case '?':
        return t.help.map(([usage, description]) => [
          { text: usage.padEnd(16, ' '), tone: 'accent' },
          { text: description, tone: 'muted' },
        ])
      case 'ls':
        if (!argument) return [[{ text: sectionIds.map((id) => `${t.sections[id]}/`).join('  '), tone: 'accent' }]]
        if (['pr', 'prs', 'pulls', 'open-source', 'opensource', 'open source'].includes(argument)) return listPulls()
        return [[{ text: fill(t.notFound, { command }), tone: 'muted' }]]
      case 'git':
        if (args[0] === 'log') return listPulls()
        return [[{ text: fill(t.notFound, { command }), tone: 'muted' }]]
      case 'open':
      case 'cd': {
        const id = sectionIds.find((candidate) => sectionNames(candidate).includes(argument))
        if (!id) return [[{ text: t.openUsage, tone: 'muted' }]]
        // Let the reply render first, then move.
        window.setTimeout(() => goTo(id), 250)
        return [[{ text: fill(t.opening, { section: t.sections[id] }), tone: 'muted' }]]
      }
      case 'contact':
      case 'mail':
        return [
          [
            { text: 'github  ', tone: 'accent' },
            { text: githubUrl.replace('https://', ''), tone: 'plain', href: githubUrl },
          ],
          ...(email
            ? [
                [
                  { text: 'email   ', tone: 'accent' },
                  { text: email, tone: 'plain', href: `mailto:${email}` },
                ] satisfies Line,
              ]
            : []),
        ]
      case 'lang': {
        if (argument !== 'en' && argument !== 'it') return [[{ text: t.langUsage, tone: 'muted' }]]
        if (argument === lang) return [[{ text: t.sameLang, tone: 'muted' }]]
        window.setTimeout(() => router.push(`/${argument}`), 400)
        return [[{ text: t.switching, tone: 'muted' }]]
      }
      case 'whoami':
        return [[{ text: 'dodoshell', tone: 'plain' }], [{ text: `${dict.role}. ${dict.line}`, tone: 'muted' }]]
      default:
        return [[{ text: fill(t.notFound, { command: name }), tone: 'muted' }]]
    }
  }

  function listPulls(): Line[] {
    if (!pulls.length) return [[{ text: t.noPulls, tone: 'muted' }]]
    return [...pulls.map(pullLine), [{ text: fill(t.pulls, counts), tone: 'muted' }]]
  }

  function submit() {
    const command = value.trim()
    setValue('')
    setRecall(null)
    if (!command) return
    if (command.toLowerCase() === 'clear') {
      setEntries([])
      setAnnouncement('')
      return
    }
    const lines = run(command)
    // Only the last few commands stay, so the hero keeps its size.
    setEntries((current) => [...current, { id: nextId.current++, command, lines }].slice(-4))
    setAnnouncement(lines.map(lineText).join('. '))
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
      return
    }
    // The up and down arrows walk through what was typed before, like a real shell.
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    const history = entries.map((entry) => entry.command)
    if (!history.length) return
    event.preventDefault()
    const index =
      event.key === 'ArrowUp'
        ? Math.max(0, (recall ?? history.length) - 1)
        : Math.min(history.length, (recall ?? history.length) + 1)
    setRecall(index === history.length ? null : index)
    setValue(history[index] ?? '')
  }

  // A click anywhere on the screen puts the caret in the prompt, as in a real
  // terminal, unless it selected text or hit a link. Not on touch screens,
  // where it would open the keyboard while someone is only scrolling past.
  function onBodyClick(event: MouseEvent) {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if ((event.target as HTMLElement).closest('a, input')) return
    if (window.getSelection()?.toString()) return
    input.current?.focus({ preventScroll: true })
  }

  const intro = pulls.slice(0, 3)

  return (
    <div
      className={`terminal ${typed ? 'terminal-typed' : ''} overflow-hidden rounded-2xl border border-nacre/12 bg-deep/55 font-mono text-[0.8125rem] leading-[1.75] shadow-[0_40px_120px_-40px_rgb(6_9_20/0.9)] backdrop-blur-md md:text-sm`}
    >
      <div aria-hidden className="flex items-center gap-1.5 border-b border-nacre/8 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-nacre/15" />
        <span className="size-2.5 rounded-full bg-nacre/15" />
        <span className="size-2.5 rounded-full bg-nacre/15" />
        <span className="ml-3 text-xs text-mist/80">~/dodoshell</span>
      </div>

      <div
        ref={body}
        onClick={onBodyClick}
        className="max-h-[min(72vh,38rem)] overflow-y-auto px-4 pt-4 pb-5 md:px-6 md:pt-5 md:pb-6"
      >
        <p className="truncate">
          <Prompt />
          <span className="t-type text-nacre" style={at(timing.whoami, 6, typeSpeed.whoami)}>
            whoami
          </span>
        </p>
        <h1
          className="t-name display hero-name my-1 text-[clamp(3.25rem,9vw,6.5rem)] font-extrabold md:my-2"
          style={at(timing.name)}
        >
          dodoshell
        </h1>
        <p className="t-show max-w-[60ch] text-nacre/90" style={at(timing.role)}>
          <span className="text-nacre">{dict.role}.</span> <span className="text-mist">{dict.line}</span>
        </p>

        {intro.length > 0 && (
          <div className="mt-3">
            <p className="truncate">
              <Prompt />
              <span className="t-type text-nacre max-md:hidden" style={at(timing.log, 36, typeSpeed.log)}>
                git log --merged --oneline | head -3
              </span>
              <span className="t-type text-nacre md:hidden" style={at(timing.log, 36, typeSpeed.log)}>
                git log --merged --oneline | head -2
              </span>
            </p>
            {intro.map((pull, index) => (
              <Output
                key={pull.url}
                line={pullLine(pull)}
                className={`t-show ${index === 2 ? 'max-md:hidden' : ''}`}
                style={at(timing.output + index * 0.09)}
              />
            ))}
          </div>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="mt-3">
            <p className="truncate text-nacre">
              <Prompt />
              {entry.command}
            </p>
            {entry.lines.map((line, index) => (
              <Output key={index} line={line} />
            ))}
          </div>
        ))}

        <form
          className="t-show relative -mx-2 mt-3 flex items-center rounded-md px-2 focus-within:bg-nacre/5 focus-within:ring-1 focus-within:ring-iris/50"
          style={at(timing.prompt)}
          onSubmit={(event) => {
            event.preventDefault()
            submit()
          }}
        >
          <label htmlFor={inputId} className="sr-only">
            {t.label}
          </label>
          <Prompt />
          <span className="relative ml-[1ch] flex-1">
            <input
              ref={input}
              id={inputId}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={focused ? t.hint : ''}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="w-full bg-transparent text-nacre caret-iris outline-none placeholder:text-mist/60"
            />
            {!value && !focused && (
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-[1ch]">
                <span className="t-cursor inline-block h-[1.15em] w-[0.6em] bg-nacre/85" />
                <span className="text-mist/60">{t.hint}</span>
              </span>
            )}
          </span>
        </form>
      </div>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  )
}
