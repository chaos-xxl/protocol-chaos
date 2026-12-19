// 长涌和起风后的短浪共用一个高度场。后两项是沿 x、z 的坡度，供海面法线使用。
// 海面、海底光纹、浪沫、雨点和叠泉上沿都在同一处采样。
export const waveField = `
  vec3 waveAt(vec2 p, float phase, float wind) {
    vec2 a = vec2(.32,.61), b = vec2(-.78,.46), c = vec2(.42,-.18);
    vec3 angle = vec3(dot(p,a) + 2.*phase, dot(p,b) + 3.*phase, dot(p,c) - phase);
    vec3 amp = vec3(.034,.019,.012);
    vec3 slope = amp*cos(angle);
    vec3 base = vec3(dot(amp,sin(angle)), a*slope.x + b*slope.y + c*slope.z);
    if (wind < .001) return base;
    vec2 w0 = vec2(.84,1.35), w1 = vec2(2.26,.88), w2 = vec2(1.37,-.63);
    vec3 high = vec3(dot(p,w0)-phase*5., dot(p,w1)-phase*9., dot(p,w2)-phase*7.);
    vec3 strength = vec3(.096,.055,.032)*wind;
    vec3 s = strength*cos(high);
    return base + vec3(dot(strength,sin(high)), w0*s.x + w1*s.y + w2*s.z);
  }`;

export const seaWaves = `
  uniform float uTime;
  uniform vec4 uMeteo;
  ${waveField}
  vec3 seaWave(vec2 p) {
    return waveAt(p, mod(uTime, 18.) * (PI2 / 18.), uMeteo.y);
  }`;
