// 三道长涌。海面、剖面、白沫和海底光纹共用同一水位；后两项是沿 x、z 的坡度。
export const seaWaves = `
  uniform float uTime;
  vec3 seaWave(vec2 p) {
    float phase = mod(uTime, 18.0) * (PI2 / 18.0);
    vec2 a = vec2(0.32, 0.61), b = vec2(-0.78, 0.46), c = vec2(0.42, -0.18);
    vec3 angle = vec3(dot(p, a) + 2.0 * phase, dot(p, b) + 3.0 * phase, dot(p, c) - phase);
    vec3 amp = vec3(0.034, 0.019, 0.012);
    vec3 slope = amp * cos(angle);
    return vec3(dot(amp, sin(angle)), a * slope.x + b * slope.y + c * slope.z);
  }`;
