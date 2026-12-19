// 正交镜头里，深度差就是前后距离。直接读主画面的深度，在最终出图时一起算接触阴影和灯光的柔边。
// 半径用米，分享卡换分辨率时，墙角、窗台和树根的阴影仍然一样宽。
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BG } from '../core/materials.js';
import { BASE } from '../core/rules.js';

export class ClayPass extends ShaderPass {
  constructor(camera, target, frame, lite = false) {
    super({
      name: 'Clay',
      uniforms: {
        tDiffuse: { value: null }, tDepth: { value: null },
        uCam: { value: new THREE.Matrix4() }, uSink: { value: -90 }, uDesk: { value: 0 }, uSculpt: { value: 0 },
        uHaze: { value: new THREE.Color(BG) }, uBase: { value: new THREE.Color(BG) },
        midY: { value: .5 }, pixel: { value: new THREE.Vector2() }, metres: { value: 0 },
        rangeZ: { value: camera.far - camera.near },
        // 背景板在画面中心的深度，以及画面每向上走一米时增加的深度。
        ground: { value: new THREE.Vector2(camera.position.distanceTo(target) - camera.near + (target.y + BASE) / frame.se, frame.ce / frame.se) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }`,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform float uSink, uDesk, uSculpt;
        uniform vec3 uHaze, uBase;
        uniform mat4 uCam;
        uniform highp sampler2D tDepth;
        uniform vec2 pixel, ground;
        uniform float midY, metres, rangeZ;

        float dz(vec2 offset, float depth) {
          return (depth - texture2D(tDepth, vUv + offset * pixel).r) * rangeZ;
        }
        // 在轮廓上选深度变化小的一边估法线，尽量不让身后的景物把边勾黑。
        float slope(vec2 axis, float depth) {
          float a = dz(axis, depth), b = dz(-axis, depth);
          return (abs(a) < abs(b) ? a : -b) / metres;
        }
        float sampleLight(vec2 offset, float depth, vec3 n, inout float glow, inout vec4 shadow) {
          vec2 p = floor(offset / metres + 0.5);
          vec3 v = vec3(p * metres, dz(p, depth));
          float d2 = dot(v, v);
          float shade = max(0.0, dot(v, n) * inversesqrt(d2 + 0.0001) - 0.075);
          // 只让很亮的暖窗和灯向周围透一点光，白雪和天空不泛光。
          vec3 c = texture2D(tDiffuse, vUv + p * pixel).rgb;
          // 只混合背景板上同一平面的投影，底座边缘和浅水保持清晰。
          float same = 1.0 - step(0.003, abs(v.z + v.y * ground.y));
          shadow += vec4(c, 1.0) * same * step(0.5, c.r);
          glow += smoothstep(0.94, 1.25, c.r) * smoothstep(0.32, 0.66, c.r - c.b)
                * smoothstep(0.22, 0.52, c.g) / (1.0 + dot(offset, offset) * 8.0);
          return shade * (1.0 - smoothstep(0.05, 1.28, d2));
        }
        void main() {
          float depth = texture2D(tDepth, vUv).r;
          vec3 n = normalize(vec3(-slope(vec2(1, 0), depth), -slope(vec2(0, 1), depth), 1.0));
          float ao = 0.0, glow = 0.0;
          vec4 shadow = vec4(0.0);
          // 成对的螺旋采样，近处照顾细缝，远处照顾屋檐和树冠。
          vec2 dir = vec2(0.96, 0.28);
          // 手机只采三对，把采样点拉开，保持大致相同的半径和明暗。
          for (int i = 0; i < ${lite ? 3 : 6}; i++) {
            vec2 offset = dir * (0.072 + ${lite ? '0.09' : '0.018'} * float(i * i));
            ao += sampleLight(offset, depth, n, glow, shadow);
            ao += sampleLight(-offset, depth, n, glow, shadow);
            dir = mat2(0.362, 0.932, -0.932, 0.362) * dir;
          }
          ${lite ? 'ao *= 2.0; glow *= 2.0; shadow *= 2.0;' : ''}
          vec4 base = texture2D(tDiffuse, vUv);
          float groundDepth = ground.x + (vUv.y - midY) * metres / pixel.y * ground.y;
          if (abs(groundDepth - depth * rangeZ) < 0.003 && base.r > 0.5) {
            base.rgb = (shadow.rgb + 1.5 * base.rgb) / (shadow.a + 1.5);
          }
          vec2 border = min(vUv, 1.0 - vUv) * metres / pixel;
          ao *= smoothstep(0.0, 0.55, min(border.x, border.y));
          vec3 c = base.rgb * (1.0 - min(0.48, ao * 0.165) * vec3(1.0, 0.96, 0.85));
          c += vec3(1.0, 0.52, 0.21) * (glow * 0.022);
          // 收住过亮的灯心，保留暖色。可选的 AgX 和输出颜色空间仍由渲染器决定。
          vec3 high = max(c - 0.88, vec3(0.0));
          c -= high * high / (high + 0.24);
          // 越接近雾底，越少施加接触阴影，避免背景上浮出水平截线。
          if (uSink > -50. && depth < .99999) {
            vec3 p = (uCam * vec4(vUv*2.-1., depth*2.-1., 1.)).xyz;
            if (p.y < uSink + 1.3) {
              float drift = .21*sin(p.x*1.62-p.z*.69) + .12*sin(p.z*4.56+p.x*5.4) + .19*cos(p.z*1.33+p.x*.83);
              c = mix(c, base.rgb, smoothstep(-.06, 1.65, uSink - p.y + drift));
            }
          }
          if (uSculpt > .5) {
            float warmth=clamp(.54+(vUv.y-.5)*.67-.15*dot(vUv-.5,vUv-.5),0.,1.);
            vec3 tint=mix(vec3(.878,.718,.606),vec3(.986,.917,.763),warmth)+uHaze-uBase;
            if (depth > .99999) {
              c=tint+base.rgb-uHaze;
            } else {
              // 亮起向阳面，阴影接一点温暖的环境反光。物件的脚边再多留一点重量。
              // 微缩摄影的小景深。镜头走近不模糊故事物件，轻量档跳过额外采样。
              ${lite ? '' : `
              float distanceToSet=depth*rangeZ-149.9;
              float softFocus=smoothstep(6.9,16.7,abs(distanceToSet));
              if(softFocus>.004 && uDesk < .5){
                vec2 a=pixel*mix(.56,1.77,softFocus);
                vec3 behind=texture2D(tDiffuse,vUv+a*vec2(.695,.357)).rgb+
                  texture2D(tDiffuse,vUv+a*vec2(-.38,.805)).rgb+
                  texture2D(tDiffuse,vUv+a*vec2(-.94,-.093)).rgb+
                  texture2D(tDiffuse,vUv+a*vec2(-.13,-.81)).rgb+
                  texture2D(tDiffuse,vUv+a*vec2(.7,-.58)).rgb;
                c=mix(c,behind*.2,.76*softFocus);
              }
              `}
              float y=dot(c,vec3(.213,.715,.072));
              float contact=smoothstep(.04,2.74,ao);
              float rim=1.-clamp(n.z,0.,1.);
              vec3 bounce=vec3(.012,.004,.009)*(1.-smoothstep(.08,.46,y));
              c=c*vec3(1.063,1.024,.973)+bounce;
              float blue=smoothstep(.03,.21,c.b-c.r);
              c=mix(c,c*vec3(.866,1.065,1.098),blue*.61);
              c*=vec3(1.)-contact*vec3(.17,.217,.235);
              c+=min(.061,glow*.032)*vec3(1.,.52,.18);
              c+=vec3(.009,.006,.003)*rim*rim;
              c=max(vec3(0.),mix(vec3(y),c,1.078));
              c=pow(c,vec3(1.025));
              float k=clamp((vUv.y-.15)*.84,0.,1.);
              c+=vec3(.031,.013,.002)*k*k*k;
              if (uSink > -50. && uDesk < .5) {
                vec3 wp = (uCam * vec4(vUv*2.-1., depth*2.-1., 1.)).xyz;
                // 雨雪会改变原本的底色。让最下方的薄雾始终淡入此刻的天空。
                float mist=smoothstep(.13,2.93,uSink-wp.y)*(1.-smoothstep(.018,.39,distance(base.rgb,uHaze)));
                c=mix(c,tint+base.rgb-uHaze,mist);
              }
            }
          }
          float opacity = base.a;
          if (uDesk > .5) {
            // 桌角没有底纸。让岩层和水雾消隐在桌面上，透明边缘恢复直通颜色。
            if (opacity < .003) { gl_FragColor = vec4(0.); return; }
            if (depth < .99999) {
              vec3 p = (uCam * vec4(vUv*2.-1., depth*2.-1., 1.)).xyz;
              float lift = smoothstep(uSink-3.3, uSink-.6, p.y);
              opacity *= mix(.45+.55*lift, 1., smoothstep(.11,.42,c.b-c.r));
            }
            opacity *= smoothstep(0.,.135,vUv.y);
            c = min(c / max(.2,base.a), vec3(1.));
          }
          gl_FragColor = vec4(c, opacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.camera = camera;
    this.span = camera.right - camera.left;
  }

  pose(look, tilt, camera) {
    this.span = camera.right - camera.left;
    this.uniforms.midY.value = .5 + .5 * camera.projectionMatrix.elements[13];
    this.uniforms.metres.value = this.span * this.uniforms.pixel.value.x / camera.zoom;
    this.uniforms.ground.value.set(150 - camera.near + (look.y + BASE) / Math.sin(tilt), 1 / Math.tan(tilt));
  }

  setSize(width, height) {
    this.uniforms.pixel.value.set(1 / width, 1 / height);
    this.uniforms.metres.value = this.span / width;
  }

  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.uCam.value.multiplyMatrices(this.camera.matrixWorld, this.camera.projectionMatrixInverse);
    this.uniforms.tDepth.value = readBuffer.depthTexture;
    super.render(renderer, writeBuffer, readBuffer);
  }
}
