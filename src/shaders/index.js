export const starfieldVert = /* glsl */`
uniform float uTime;
uniform float uSize;
attribute float aScale;
attribute float aPhase;
varying float vAlpha;
varying vec3 vColor;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;
  gl_Position = projectedPosition;

  float twinkle = sin(uTime * 2.0 + aPhase * 6.28318) * 0.5 + 0.5;
  vAlpha = 0.3 + twinkle * 0.7;

  gl_PointSize = uSize * aScale * (1.0 / -viewPosition.z);
  gl_PointSize = clamp(gl_PointSize, 0.5, 8.0);

  float colorMix = sin(aPhase * 3.14) * 0.5 + 0.5;
  vColor = mix(
    vec3(0.8, 0.9, 1.0),
    vec3(1.0, 0.95, 0.8),
    colorMix
  );
}
`

export const starfieldFrag = /* glsl */`
varying float vAlpha;
varying vec3 vColor;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float dist = length(uv);
  if (dist > 0.5) discard;

  float alpha = (1.0 - dist * 2.0) * vAlpha;
  float glow = exp(-dist * 8.0) * 0.6;
  alpha += glow;

  gl_FragColor = vec4(vColor, clamp(alpha, 0.0, 1.0));
}
`

export const nebulaVert = /* glsl */`
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPosition = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const nebulaFrag = /* glsl */`
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uOpacity;
varying vec2 vUv;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                      -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
                           dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 uv) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < 5; i++) {
    value += amplitude * snoise(uv * frequency);
    amplitude *= 0.5;
    frequency *= 2.0;
  }
  return value;
}

void main() {
  vec2 uv = vUv - 0.5;
  float t = uTime * 0.05;
  vec2 q = vec2(fbm(uv + t), fbm(uv + vec2(1.7, 9.2)));
  vec2 r = vec2(fbm(uv + q + vec2(1.7 + t, 9.2)),
                fbm(uv + q + vec2(8.3, 2.8 + t)));
  float f = fbm(uv + r);

  float dist = length(uv);
  float falloff = 1.0 - smoothstep(0.2, 0.5, dist);

  float n = clamp(f * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uColor1, uColor2, n);
  col = mix(col, uColor3, clamp(f * f * 2.0, 0.0, 1.0));

  float alpha = falloff * uOpacity * (0.4 + n * 0.6);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`

export const planetVert = /* glsl */`
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;

void main() {
  vNormal = normalize(normalMatrix * normal);
  vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const planetFrag = /* glsl */`
uniform vec3 uColor;
uniform vec3 uGlowColor;
uniform float uTime;
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;

void main() {
  vec3 viewDir = normalize(-vPosition);
  float fresnel = 1.0 - max(dot(viewDir, vNormal), 0.0);
  fresnel = pow(fresnel, 2.5);

  float pulse = sin(uTime * 1.5) * 0.1 + 0.9;
  vec3 baseColor = uColor * pulse;
  vec3 glow = uGlowColor * fresnel * 2.0;
  vec3 finalColor = baseColor + glow;
  float alpha = 0.85 + fresnel * 0.15;

  gl_FragColor = vec4(finalColor, alpha);
}
`

export const shootingStarVert = /* glsl */`
attribute float aProgress;
attribute float aAlpha;
attribute float aLength;
varying float vAlpha;
varying float vProgress;
uniform float uTime;

void main() {
  vAlpha = aAlpha;
  vProgress = aProgress;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = 2.0;
}
`

export const shootingStarFrag = /* glsl */`
varying float vAlpha;
varying float vProgress;

void main() {
  float fade = (1.0 - vProgress) * vAlpha;
  gl_FragColor = vec4(0.8, 0.95, 1.0, fade * 0.9);
}
`
