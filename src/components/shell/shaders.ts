// 3D simplex noise by Ian McEwan and Stefan Gustavson (Ashima Arts),
// MIT licensed: https://github.com/ashima/webgl-noise
const noise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`

// Half a step of noise per pixel, so dark gradients don't break into bands.
const dither = /* glsl */ `
float dither(vec2 pixel) {
  return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715)))) - 0.5;
}
`

export const vertexShader = /* glsl */ `
varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vObject;
varying vec2 vCoord;

void main() {
  vec4 world = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vPosition = -world.xyz;
  vObject = position;
  vCoord = uv;
  gl_Position = projectionMatrix * world;
}
`

// A nautilus lit like a product shot. Its colour is real thin-film
// interference, its shine a small studio reflected in the surface. vCoord.x
// runs along the spiral, vCoord.y around the tube. uFade dissolves the solid
// shell into a thin film, so behind text only its rim and highlights remain.
export const fragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec2 uPointer;
uniform float uTime;
uniform float uFade;
uniform float uTurbulence;

varying vec3 vNormal;
varying vec3 vPosition;
varying vec3 vObject;
varying vec2 vCoord;

${noise}
${dither}

// Light reflected by a film of the given thickness in nanometres, per wavelength.
vec3 interference(float cosine, float thickness) {
  float refracted = sqrt(1.0 - (1.0 - cosine * cosine) / 1.77);
  vec3 phase = 12.56637 * 1.33 * thickness * refracted / vec3(650.0, 510.0, 475.0);
  return 0.5 - 0.5 * cos(phase);
}

// The room the shell reflects: a dim gradient, a large softbox and a thin strip light.
vec3 studio(vec3 ray, vec3 key) {
  vec3 room = mix(vec3(0.015, 0.02, 0.05), vec3(0.2, 0.2, 0.3), smoothstep(-0.5, 0.9, ray.y));
  float softbox = smoothstep(0.72, 0.9, dot(ray, normalize(vec3(-0.55, 0.65, 0.5))));
  float strip = smoothstep(0.07, 0.0, abs(ray.x - 0.74)) * smoothstep(-0.65, -0.1, ray.y) * smoothstep(0.75, 0.2, ray.y);
  float pointer = pow(max(dot(ray, key), 0.0), 260.0);
  return room + vec3(1.0, 0.98, 1.02) * (softbox * 1.05 + strip * 0.55 + pointer * 2.2);
}

void main() {
  vec3 view = normalize(vPosition);
  bool inside = !gl_FrontFacing;
  vec3 normal = normalize(vNormal) * (inside ? -1.0 : 1.0);

  // Fine growth lines across the tube, faded out where they get thinner than a pixel.
  float along = vCoord.x * 110.0;
  float lines = sin(along * 6.28318) * (1.0 - smoothstep(0.12, 0.35, fwidth(along)));

  // The flame bands of a real nautilus: wavy stripes from the axis outwards,
  // strongest on the older whorls and gone near the opening.
  float wave = sin(vCoord.y * 6.28318) * 0.9 + snoise(vObject * 1.7) * 0.6;
  float flames = smoothstep(0.2, 0.9, sin(vCoord.x * 48.0 + wave)) * (1.0 - smoothstep(0.78, 0.98, vCoord.x));

  // A slow drift through the layers keeps the colour alive without moving the shape.
  float warp = snoise(vObject * 1.3 + vec3(uTime * 0.03)) + snoise(vObject * 3.1 - vec3(uTime * 0.02)) * 0.3;

  // The growth lines and the drift bend the reflections, measured in object
  // space so the relief keeps its look at any size on screen.
  vec3 dx = dFdx(vPosition);
  vec3 dy = dFdy(vPosition);
  float size = length(dx) / max(length(dFdx(vObject)), 0.00001);
  // Behind text the ridges would only add glitter, so they fade with the shell.
  float relief = (warp * 0.012 + lines * 0.001 * uFade) * size;
  vec3 r1 = cross(dy, normal);
  vec3 r2 = cross(normal, dx);
  float det = dot(dx, r1);
  normal = normalize(abs(det) * normal - sign(det) * (dFdx(relief) * r1 + dFdy(relief) * r2));

  float facing = clamp(dot(normal, view), 0.0, 1.0);
  float fresnel = pow(1.0 - facing, 3.0);

  float thickness = 380.0 + warp * (70.0 + uTurbulence * 80.0) + flames * 110.0 + lines * 3.0;
  vec3 film = interference(facing, thickness);
  vec3 palette = (uColorA * film.r + uColorB * film.g + uColorC * film.b) / max(film.r + film.g + film.b, 0.001);
  vec3 overtone = mix(film, palette, 0.6);

  vec3 key = normalize(vec3(uPointer * 0.9, 0.9));
  float wrap = dot(normal, key) * 0.5 + 0.5;
  vec3 mirror = reflect(-view, normal);
  vec3 reflection = studio(mirror, key);

  // A pale body shows through on the lit side; inside the opening it is almost
  // pure mother of pearl. The film colours whatever the surface reflects.
  float pale = inside ? 0.62 : 0.34;
  vec3 body = mix(overtone * 0.75, vec3(0.9, 0.88, 0.94), wrap * wrap * pale) * mix(inside ? 0.3 : 0.12, 1.0, wrap * wrap);
  vec3 shell = body + reflection * mix(overtone * 1.25, vec3(1.0), 0.6) * (0.32 + fresnel * 0.68) + overtone * fresnel * 0.5;

  float shine = dot(reflection, vec3(0.33));
  float ghost = 0.03 + flames * 0.03 + fresnel * 0.5 + smoothstep(0.4, 1.3, shine) * 0.3;
  float alpha = mix(ghost, 1.0, smoothstep(0.32, 1.0, uFade));
  gl_FragColor = vec4(shell + dither(gl_FragCoord.xy) / 255.0, alpha + dither(gl_FragCoord.yx) / 255.0);
}
`

// A soft light around the shell, so its edge melts into the page. Drawn on the
// inside of a larger sphere: strongest behind the shell, gone at the silhouette.
export const haloVertexShader = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;

void main() {
  vec4 world = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-world.xyz);
  gl_Position = projectionMatrix * world;
}
`

export const haloFragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uFade;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vView;

${dither}

void main() {
  vec3 normal = normalize(vNormal);
  float glow = pow(abs(dot(normal, normalize(vView))), 3.5);
  float sweep = atan(normal.y, normal.x) + uTime * 0.12;
  vec3 swept = mix(mix(uColorA, uColorB, 0.5 + 0.5 * sin(sweep)), uColorC, 0.5 + 0.5 * sin(sweep * 2.0 + 1.0) * 0.5);
  // The angle has no meaning at the centre, so the colours settle into their average there.
  vec3 color = mix((uColorA + uColorB + uColorC) / 3.0, swept, smoothstep(0.25, 0.85, length(normal.xy)));
  gl_FragColor = vec4(color, glow * mix(0.14, 0.42, smoothstep(0.32, 1.0, uFade)) + dither(gl_FragCoord.xy) * 1.5 / 255.0);
}
`
