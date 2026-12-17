'use client'

import dynamic from 'next/dynamic'
import { useSyncExternalStore } from 'react'
import { spiralPath } from './spiral'

const ShellCanvas = dynamic(() => import('./ShellCanvas'), { ssr: false })

type Mode = 'pending' | 'static' | 'still' | 'live'

let detected: Mode | undefined

function detectMode(): Mode {
  if (detected) return detected
  const canvas = document.createElement('canvas')
  const hasWebGL = Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  if (!hasWebGL) detected = 'static'
  // Weak devices keep the static picture: a stuttering hero is worse than none.
  else if ((navigator.hardwareConcurrency ?? 8) < 4) detected = 'static'
  else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) detected = 'still'
  else detected = 'live'
  return detected
}

const subscribe = () => () => {}

const outline = spiralPath(46)

// The same nautilus drawn flat: a soft glow in the shell's colours and its
// spiral traced over it. It shows while the canvas loads and stays as the
// whole effect where WebGL isn't worth it.
export function ShellBackdrop() {
  const mode = useSyncExternalStore(subscribe, detectMode, () => 'pending' as Mode)
  const hasCanvas = mode === 'live' || mode === 'still'

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-1/2 right-[4%] size-[min(44vw,560px)] -translate-y-1/2 max-md:top-[4%] max-md:right-1/2 max-md:size-[min(68vw,340px)] max-md:translate-x-1/2 max-md:translate-y-0">
        <div
          className={`absolute inset-[8%] rounded-full bg-[conic-gradient(from_120deg,#a898ff,#7fe3d6,#f4a8c8,#a898ff)] blur-[80px] transition-opacity duration-[1500ms] ${hasCanvas ? 'opacity-0' : 'opacity-40'}`}
        />
        <svg
          viewBox="-50 -50 100 100"
          className={`absolute inset-0 size-full -rotate-[20deg] transition-opacity duration-[1500ms] ${hasCanvas ? 'opacity-0' : 'opacity-80'}`}
        >
          <defs>
            <linearGradient id="shell-fallback" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ece8f4" />
              <stop offset="0.55" stopColor="#a898ff" />
              <stop offset="1" stopColor="#7fe3d6" />
            </linearGradient>
          </defs>
          <path
            d={outline}
            fill="url(#shell-fallback)"
            fillOpacity="0.14"
            stroke="url(#shell-fallback)"
            strokeWidth="0.6"
            strokeOpacity="0.8"
          />
        </svg>
      </div>
      {hasCanvas && (
        <div className="shell-fade-in absolute inset-0">
          <ShellCanvas animate={mode === 'live'} />
        </div>
      )}
    </div>
  )
}
