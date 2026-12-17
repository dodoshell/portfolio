'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { AdditiveBlending, BackSide, Color, DoubleSide, MathUtils, type Group, type ShaderMaterial } from 'three'
import { createShellGeometry } from './geometry'
import { getPalette } from './palettes'
import { fragmentShader, haloFragmentShader, haloVertexShader, vertexShader } from './shaders'

type Section = { name: string | undefined; isFirst: boolean }

// The innermost [data-shell] element under the middle of the viewport decides
// the palette, so the project in front of the gallery wins over the section.
function currentSection(): Section {
  const middle = window.innerHeight / 2
  let match: HTMLElement | undefined
  for (const section of document.querySelectorAll<HTMLElement>('[data-shell]')) {
    const rect = section.getBoundingClientRect()
    if (rect.top <= middle && rect.bottom >= middle) match = section
  }
  const name = match?.dataset.shell
  return { name, isFirst: window.scrollY < window.innerHeight * 0.5 }
}

const colorCache = new Map<string, Color>()
const toColor = (hex: string) => {
  let color = colorCache.get(hex)
  if (!color) colorCache.set(hex, (color = new Color(hex)))
  return color
}

// Seen from the side, a little turned, so the spiral reads at a glance and the
// opening shows some of its mother of pearl.
const rest = { x: 0.32, y: -0.42, z: 0.35 }

function Shell({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null)
  const spin = useRef<Group>(null)
  const material = useRef<ShaderMaterial>(null)
  const lastScroll = useRef(0)
  const pointer = useRef({ x: 0.4, y: 0.2 })
  const frame = useRef(0)
  const target = useRef({ palette: getPalette(undefined), isFirst: true })
  const { viewport } = useThree()
  const geometry = useMemo(() => createShellGeometry(), [])

  const uniforms = useMemo(() => {
    const palette = getPalette(undefined)
    return {
      uTime: { value: 0 },
      uTurbulence: { value: palette.turbulence },
      uPointer: { value: [0.4, 0.2] },
      uFade: { value: 1 },
      uColorA: { value: new Color(palette.colors[0]) },
      uColorB: { value: new Color(palette.colors[1]) },
      uColorC: { value: new Color(palette.colors[2]) },
    }
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((state, delta) => {
    if (!group.current || !spin.current || !material.current) return
    const u = material.current.uniforms

    if (frame.current++ % 8 === 0) {
      const section = currentSection()
      target.current = { palette: getPalette(section.name), isFirst: section.isFirst }
    }

    const { palette } = target.current
    const narrow = viewport.width < 4.5
    // On phones only the home hero has room above the text for a bright shell.
    const isFirst = target.current.isFirst && (!narrow || palette === getPalette('nacre'))
    const ease = 1 - Math.exp(-delta * 2.5)

    u.uTime.value = animate ? state.clock.elapsedTime : 4
    u.uTurbulence.value = MathUtils.lerp(u.uTurbulence.value, palette.turbulence, ease)
    u.uFade.value = MathUtils.lerp(u.uFade.value, isFirst ? 1 : narrow ? 0.22 : 0.32, ease)
    u.uColorA.value.lerp(toColor(palette.colors[0]), ease)
    u.uColorB.value.lerp(toColor(palette.colors[1]), ease)
    u.uColorC.value.lerp(toColor(palette.colors[2]), ease)

    const [px, py] = u.uPointer.value
    u.uPointer.value = [
      MathUtils.lerp(px, pointer.current.x, 1 - Math.exp(-delta * 3)),
      MathUtils.lerp(py, pointer.current.y, 1 - Math.exp(-delta * 3)),
    ]

    // On wide screens the shell keeps to its side without leaving the frame.
    const scale = narrow ? Math.min(1.1, viewport.width * 0.34) : Math.min(1.2, viewport.width * 0.19)
    const reach = viewport.width / 2 - scale * 0.9
    const restX = narrow ? 0 : MathUtils.clamp(palette.x, -reach, reach)
    group.current.position.x = MathUtils.lerp(group.current.position.x, restX, ease)
    group.current.position.y = MathUtils.lerp(
      group.current.position.y,
      narrow && isFirst ? viewport.height * 0.27 : 0,
      ease,
    )
    group.current.scale.setScalar(scale)

    if (animate) {
      // Scrolling winds the spiral around its own axis, so the page feels
      // connected to it; the pointer tilts it a little toward the visitor.
      const scrolled = window.scrollY - lastScroll.current
      lastScroll.current = window.scrollY
      const time = state.clock.elapsedTime
      spin.current.rotation.z += delta * 0.05 - scrolled * 0.0012
      group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, rest.x - pointer.current.y * 0.22, ease)
      group.current.rotation.y = MathUtils.lerp(
        group.current.rotation.y,
        rest.y + Math.sin(time * 0.17) * 0.28 + pointer.current.x * 0.3,
        ease,
      )
    }
  })

  return (
    <group ref={group} position={[1.6, 0, 0]} rotation={[rest.x, rest.y, 0]} scale={1.2}>
      <mesh scale={1.55} renderOrder={-1}>
        <icosahedronGeometry args={[1, 8]} />
        <shaderMaterial
          vertexShader={haloVertexShader}
          fragmentShader={haloFragmentShader}
          uniforms={uniforms}
          side={BackSide}
          blending={AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>
      <group ref={spin} rotation={[0, 0, rest.z]}>
        <mesh geometry={geometry}>
          <shaderMaterial
            ref={material}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            side={DoubleSide}
            transparent
          />
        </mesh>
      </group>
    </group>
  )
}

export default function ShellCanvas({ animate }: { animate: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={animate ? 'always' : 'demand'}
    >
      <Shell animate={animate} />
    </Canvas>
  )
}
