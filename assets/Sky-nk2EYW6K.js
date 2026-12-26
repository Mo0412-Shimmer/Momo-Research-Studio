import{D as e,_ as t,d as n,g as r,m as i,p as a,t as o,w as s}from"./index-DjVczWvE.js";var c=e(s(),1),l=n(),u=`momo:astrarium:v1:`;function d(e,t){return u+JSON.stringify([e,t].sort())}function f(){return new Set(Object.keys(localStorage).filter(e=>e.startsWith(u)))}var p=[[`找到第一颗星`,`每颗带名字的星都来自工作台。选一篇文献，查看它的笔记、批注和关联资料。`],[`留下一条灵感`,`从刚才的资料出发写一句研究问题。保存后，这条灵感也会出现在「研究灵感」中。`],[`沿星线回看`,`点击关联列表里的来源，回到刚才的文献。用「局部」切换一到三层关系，或用「全局」查看全部资料。`]];function m({papers:e,visit:n,hidden:s}){let[m,h]=c.useState([]),[g,_]=c.useState(),[v,y]=c.useState(new Set),[b,x]=c.useState(``),[S,C]=c.useState(``),[w,T]=c.useState(``),[E,D]=c.useState(``),[O,k]=c.useState(0),[A,j]=c.useState(``),[M,N]=c.useState(``),[P,F]=c.useState(!1),[I,L]=c.useState(0),[R,z]=c.useState(-1),[ee,B]=c.useState(0),[V,te]=c.useState(innerWidth<720);c.useEffect(()=>{let t=!0,n=()=>te(innerWidth<720),r=()=>y(f());return window.addEventListener(`resize`,n),window.addEventListener(`storage`,r),Promise.all([i(),a(`reading`)]).then(([n,i])=>{if(!t)return;let a=e.map(e=>({id:e.id,title:e.title,text:[e.authors,e.year,e.tags,e.abstract].filter(Boolean).join(` · `),kind:`文献`,target:{paper:e},links:[]}));for(let t of i){if(t.kind!==`mark`&&t.kind!==`note`)continue;let n=e.find(e=>e.id===t.paper);if(!n)continue;let r=o(t);a.push({id:n.id+`#`+t.id,title:`P.`+t.page+` · `+r.replace(/### [^\n]*\n/g,``).slice(0,55),text:n.title+`
`+r,kind:t.kind===`mark`?`批注`:`笔记`,links:[n.id],target:{paper:n,target:{page:t.page,mark:t.kind===`mark`?t:void 0},note:t.kind===`note`?t:void 0}})}r(),h(a),_(n),localStorage.getItem(u+`intro`)||z(0)}).catch(()=>N(`读取失败，请检查浏览器存储权限`)),()=>{t=!1,window.removeEventListener(`resize`,n),window.removeEventListener(`storage`,r)}},[e,ee]);let{all:H,byId:U,adj:ne}=c.useMemo(()=>{let e=[...m,...(g?.entries||[]).map(e=>({id:e.id,title:e.title,kind:e.kind,text:[e.body,e.tags,...Object.values(e.extra)].filter(Boolean).join(`
`),entry:e,links:e.links}))],t=new Map(e.map(e=>[e.id,e])),n=new Map(e.map(e=>[e.id,new Set]));function r(e,r){t.has(e)&&t.has(r)&&e!==r&&(n.get(e).add(r),n.get(r).add(e))}for(let t of e)for(let e of t.links)r(t.id,e);for(let e of v)try{let t=JSON.parse(e.slice(18));Array.isArray(t)&&t.length===2&&r(t[0],t[1])}catch{}return{all:e,byId:t,adj:n}},[m,g,v]),W=U.get(b),G=ne.get(b)||new Set,K=U.get(`demo-bench`)||H[0],re=new Set([b]);for(let e=0;e<O;e++)for(let e of[...re])ne.get(e)?.forEach(e=>re.add(e));let ie=H.filter(e=>(!E||e.kind===E)&&(!w.trim()||(e.title+` `+e.text).toLowerCase().includes(w.trim().toLowerCase()))),ae=O&&W?[...re].map(e=>U.get(e)):H,q=V?6:15,J=Math.max(1,Math.ceil(ae.length/q)),Y=Math.min(I,J-1),X=ae.slice(Y*q,(Y+1)*q),Z=Math.min(V?2:5,Math.ceil(Math.sqrt(X.length*1.45))),oe=Math.ceil(X.length/Z),se=X.map((e,t)=>({s:e,x:100*((t%Z+.5)/Math.min(Z,X.length-Math.floor(t/Z)*Z)),y:100*((Math.floor(t/Z)+.5)/oe)+Math.sin(t*3.7)*6}));function Q(e){x(e),C(`详情`),T(``),D(``),L(O?0:Math.floor(H.findIndex(t=>t.id===e)/q)),N(``)}function $(){z(-1);try{localStorage.setItem(u+`intro`,`1`)}catch{N(`导引偏好未保存`)}}async function ce(e,t,n=!1){if(g&&!P){F(!0),N(``);try{let i=e.entry?e:t.entry?t:null;if(i?.entry){let a=i===e?t:e;_(await r(g.version,{...i.entry,links:n?i.links.filter(e=>e!==a.id):[...new Set([...i.links,a.id])]}))}else{let r=d(e.id,t.id);n?localStorage.removeItem(r):localStorage.setItem(r,`1`),y(f())}C(`详情`),N(n?`关联已解除`:`已建立双向关联`)}catch(e){N(e instanceof Error?e.message:`关联未保存`)}finally{F(!1)}}}return s?null:l.jsxs(`div`,{className:`atlas`,children:[l.jsxs(`div`,{className:`sky-map`,children:[l.jsx(`svg`,{viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:se.flatMap((e,t)=>se.slice(t+1).map(t=>ne.get(e.s.id)?.has(t.s.id)?l.jsx(`line`,{x1:e.x,y1:e.y,x2:t.x,y2:t.y,vectorEffect:`non-scaling-stroke`,stroke:[e.s.id,t.s.id].includes(b)?`#ffd390`:`#c5daef99`},e.s.id+t.s.id):null))}),se.map(({s:e,x:t,y:n})=>l.jsxs(`button`,{className:`sky-node`,"aria-pressed":e.id===b,title:e.title,onClick:()=>{Q(e.id),R===0&&(z(1),C(`灵感`))},style:{left:t+`%`,top:n+`%`},children:[l.jsx(`span`,{children:e.kind}),l.jsx(`b`,{children:e.title})]},e.id))]}),l.jsxs(`div`,{className:`sky-tools`,children:[l.jsxs(`button`,{onClick:()=>{C(`搜索`),z(-1),T(``),D(``)},children:[`搜索 · `,H.length]}),l.jsx(`button`,{onClick:()=>{k(0),L(0),x(``),C(``),z(-1)},children:`全局`}),l.jsx(`button`,{disabled:!K,onClick:()=>{W||x(K.id),k(O%3+1),L(0),C(``),z(-1)},children:O?`局部 · `+O+` 层`:`局部`}),l.jsx(`button`,{onClick:()=>{z(0),C(``),k(0),L(0)},children:`导引`})]}),J>1&&l.jsxs(`div`,{className:`sky-pages`,children:[l.jsx(`button`,{disabled:!Y,onClick:()=>L(Y-1),children:`上一页`}),` `,Y+1,`/`,J,` `,l.jsx(`button`,{disabled:Y===J-1,onClick:()=>L(Y+1),children:`下一页`})]}),(S||R>=0||!g||M)&&l.jsxs(`section`,{className:`sky-info`,children:[l.jsx(`button`,{className:`sky-x`,"aria-label":`关闭面板`,onClick:()=>{C(``),$(),N(``)},children:`×`}),!g&&!M&&`正在整理星图…`,R>=0&&l.jsxs(`div`,{children:[l.jsxs(`small`,{children:[`ASTRARIUM　0`,R+1,` / 03`]}),l.jsx(`h2`,{children:p[R][0]}),l.jsx(`p`,{children:p[R][1]}),R===0&&K&&l.jsxs(`button`,{onClick:()=>{Q(K.id),z(1),C(`灵感`)},children:[`从`,K.id===`demo-bench`?`示例文献`:`第一条资料`,`开始`]}),l.jsx(`button`,{onClick:$,children:R===2?`完成导引`:`跳过导引`})]}),M&&l.jsx(`p`,{role:`status`,children:M}),M&&!M.startsWith(`已`)&&l.jsx(`button`,{onClick:()=>{N(``),B(ee+1)},children:`刷新资料`}),W&&S===`详情`&&l.jsxs(l.Fragment,{children:[l.jsxs(`small`,{children:[W.kind,` · `,G.size,` 条关联`]}),l.jsx(`h2`,{children:W.title}),l.jsx(`p`,{children:W.text.slice(0,400)}),l.jsxs(`button`,{onClick:()=>n(W),children:[`打开`,W.kind]}),l.jsx(`button`,{onClick:()=>{C(`关联`),D(``),T(``),$()},children:`添加关联`}),l.jsx(`button`,{onClick:()=>{C(`灵感`),$()},children:`写灵感`}),[...G].map(e=>{let t=U.get(e);return l.jsxs(`div`,{className:`sky-row`,children:[l.jsxs(`button`,{onClick:()=>{Q(e),$()},children:[t.kind,` · `,t.title]}),(W.entry||t.entry||v.has(d(b,e)))&&l.jsx(`button`,{disabled:P,onClick:()=>{confirm(`解除这两条资料的关联？原始资料会保留。`)&&ce(W,t,!0)},children:`解除`})]},e)})]}),S===`灵感`&&W&&l.jsxs(l.Fragment,{children:[l.jsxs(`p`,{children:[`关联至 `,W.title]}),l.jsx(`textarea`,{maxLength:400,"aria-label":`新灵感`,placeholder:`例如，长椅的位置会影响陌生人之间的交谈吗？`,value:A,onChange:e=>j(e.target.value)}),l.jsx(`button`,{disabled:!A.trim()||P,onClick:async function(){if(g&&W&&A.trim()&&!P){F(!0);try{let e={...t(`灵感`),title:A.trim(),links:[b]};_(await r(g.version,e)),j(``),x(e.id),k(1),L(0),C(`详情`),N(`已保存到研究灵感`),R===1&&z(2)}catch(e){N(e instanceof Error?e.message:`保存失败`)}finally{F(!1)}}},children:`保存并连接`})]}),(S===`搜索`||S===`关联`)&&l.jsxs(l.Fragment,{children:[l.jsx(`h2`,{children:S===`搜索`?`搜索星辰`:`关联至 `+W?.title}),l.jsx(`input`,{"aria-label":`搜索资料`,placeholder:`标题、摘录或关键词`,value:w,onChange:e=>T(e.target.value)}),l.jsxs(`select`,{"aria-label":`资料类型`,value:E,onChange:e=>D(e.target.value),children:[l.jsx(`option`,{value:``,children:`全部类型`}),[...new Set(H.map(e=>e.kind))].map(e=>l.jsx(`option`,{children:e},e))]}),ie.filter(e=>S===`搜索`||e.id!==b&&!G.has(e.id)).map(e=>l.jsx(`div`,{className:`sky-row`,children:l.jsxs(`button`,{disabled:P,onClick:()=>S===`关联`&&W?ce(W,e):Q(e.id),children:[e.kind,` · `,e.title]})},e.id)),!ie.some(e=>S===`搜索`||e.id!==b&&!G.has(e.id))&&l.jsx(`p`,{children:`暂无匹配资料`})]})]})]})}var h=8,g=4,_=2.2,v=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,y=`#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFocal;
uniform vec2 uRotation;
uniform float uGloss;
uniform float uDepth;
uniform float uDensity;
uniform float uHueShift;
uniform float uSpeed;
uniform vec2 uMouse;
uniform float uStarGlow;
uniform float uFlareGain;
uniform float uSquash;
uniform float uSaturation;
uniform float uMouseRepulsion;
uniform float uTwinkleIntensity;
uniform float uRotationAngle;
uniform float uRepulsionStrength;
uniform float uMouseActiveFactor;
uniform float uAutoCenterRepulsion;
uniform int uLayers;
uniform vec3 uColors[${g}];
uniform int uColorCount;
uniform float uWarp;
uniform float uReveal;
uniform float uMode;
uniform vec3 uBackground;
uniform float uOpacity;
out vec4 outColor;

#define STAR_COLOR_CUTOFF 0.2
#define MAT45 mat2(0.7071, -0.7071, 0.7071, 0.7071)
#define PERIOD 3.0

float Hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float tri(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

float tris(float x) {
  float t = fract(x);
  return 1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0));
}

float trisn(float x) {
  float t = fract(x);
  return 2.0 * (1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0))) - 1.0;
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float Star(vec2 uv, float flare, vec2 radial, float invReach) {
#ifdef WARP
  float along = dot(uv, radial);
  float d = sqrt(max(dot(uv, uv) - uSquash * along * along, 0.0));
#else
  float d = length(uv);
#endif
  float m = uStarGlow / d;
  float rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * flare * uFlareGain;
  uv *= MAT45;
  rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * 0.3 * flare * uFlareGain;
  m *= smoothstep(1.0, 0.2, d * invReach);
#ifdef WARP
  m *= mix(1.0, smoothstep(1.0, 0.55, length(uv) * invReach), min(uWarp * 4.0, 1.0));
#endif
  return m;
}

vec3 StarLayer(vec2 uv, vec2 radial, vec2 repelAt, float pushCells, float spread) {
  vec3 col = vec3(0.0);
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 si = id + offset;
      float seed = Hash21(si);
      float size = fract(seed * 345.32);
      float glossLocal = tri(uGloss / (PERIOD * seed + 1.0));
      float flareSize = smoothstep(0.9, 1.0, size) * glossLocal;

#ifdef PALETTE
      float pick = Hash21(si + 7.0) * float(uColorCount);
      vec3 base = uColors[int(min(floor(pick), float(uColorCount - 1)))];
#else
      float red = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 1.0)) + STAR_COLOR_CUTOFF;
      float blu = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 3.0)) + STAR_COLOR_CUTOFF;
      float grn = min(red, blu) * seed;
      vec3 base = vec3(red, grn, blu);
      float hue = atan(base.g - base.r, base.b - base.r) / (2.0 * 3.14159) + 0.5;
      hue = fract(hue + uHueShift / 360.0);
      float sat = length(base - vec3(dot(base, vec3(0.299, 0.587, 0.114)))) * uSaturation;
      float val = max(max(base.r, base.g), base.b);
      base = hsv2rgb(vec3(hue, sat, val));
#endif

      vec2 pad = vec2(tris(seed * 34.0 + uTime * uSpeed / 10.0), tris(seed * 38.0 + uTime * uSpeed / 30.0)) - 0.5;
      vec2 shift = vec2(0.0);
      float invReach = 1.0;
#ifdef REPEL
      vec2 away = si + 0.5 + pad - repelAt;
      float dist = length(away);
      float q = dist * spread;
      float cells = pushCells * exp(-q * q);
      float moved = cells * inversesqrt(1.0 + cells * cells * 2.78);
      shift = away * (moved / max(dist, 0.0001));
      invReach = 1.0 / (1.0 - moved);
#endif
      float star = Star(gv - offset - pad - shift, flareSize, radial, invReach);
      float twinkle = trisn(uTime * uSpeed + seed * 6.2831) * 0.5 + 1.0;
      twinkle = mix(1.0, twinkle, uTwinkleIntensity);
      col += star * twinkle * size * base;
    }
  }
  return col;
}

void main() {
  vec2 focalPx = uFocal * uResolution;
  vec2 uv = (gl_FragCoord.xy - focalPx) / uResolution.y;
  vec2 mouseNorm = uMouse - vec2(0.5);

  vec2 repelAt = vec2(0.0);
  float strength = 0.0;
  float push = 0.0;
  if (uAutoCenterRepulsion > 0.0) {
    strength = uAutoCenterRepulsion;
    push = strength * 0.05;
  } else if (uMouseRepulsion > 0.5) {
    repelAt = (uMouse * uResolution - focalPx) / uResolution.y;
    strength = max(uRepulsionStrength, 0.0);
    push = strength * 0.05 * uMouseActiveFactor;
  } else {
    uv += mouseNorm * 0.1 * uMouseActiveFactor;
  }
  float radius = 0.16 + 0.04 * strength;

  vec2 radial = length(uv) > 0.0001 ? normalize(uv) : vec2(1.0, 0.0);
  float angle = uRotationAngle;
  uv = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * uv;
  uv = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * uv;
  radial = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * radial;
  radial = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * radial;
  repelAt = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * repelAt;
  repelAt = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * repelAt;

  vec3 col = vec3(0.0);
  float layers = float(uLayers);
  for (int k = 0; k < ${h}; k++) {
    if (k >= uLayers) break;
    float i = float(k) / layers;
    float depth = fract(i + uDepth);
    float scale = mix(20.0 * uDensity, 0.5 * uDensity, depth);
    float fade = depth * smoothstep(1.0, 0.9, depth);
    vec2 offset = vec2(i * 453.32);
    col += StarLayer(uv * scale + offset, radial, repelAt * scale + offset, push * scale, 1.0 / (scale * radius)) * fade;
  }
  col *= uReveal;

  if (uMode > 1.5) {
    vec3 lit = col * smoothstep(0.0, 0.3, length(col));
    float energy = max(max(lit.r, lit.g), lit.b);
    vec3 tint = lit / max(energy, 0.0001);
    vec3 ink = tint * (0.16 / max(dot(tint, vec3(0.2126, 0.7152, 0.0722)), 0.16));
    float coverage = pow(min(energy * 1.3, 1.0), 1.3) * 0.92 * uOpacity;
    outColor = uMode > 2.5 ? vec4(ink * coverage, coverage) : vec4(mix(uBackground, ink, coverage), 1.0);
  } else if (uMode > 0.5) {
    float alpha = min(smoothstep(0.0, 0.3, length(col)), 1.0) * uOpacity;
    outColor = vec4(col * alpha, alpha);
  } else {
    outColor = vec4(mix(uBackground, col, uOpacity), 1.0);
  }
}`,b=(e,t,n)=>Math.min(n,Math.max(t,e)),x=(e,t,n)=>(e?4:0)+(t?2:0)+ +!!n,S=(e,t,n,r)=>{let i=`${t?`#define PALETTE
`:``}${n?`#define REPEL
`:``}${r?`#define WARP
`:``}`,a=e.createProgram(),o=e.createShader(e.VERTEX_SHADER),s=e.createShader(e.FRAGMENT_SHADER);return!a||!o||!s?null:(e.shaderSource(o,v),e.shaderSource(s,y.replace(`
`,`
${i}`)),e.compileShader(o),e.compileShader(s),e.attachShader(a,o),e.attachShader(a,s),e.bindAttribLocation(a,0,`aPosition`),e.linkProgram(a),e.deleteShader(o),e.deleteShader(s),a)},C=(e,t)=>{if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let n={},r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;i++){let r=e.getActiveUniform(t,i);r&&(n[r.name.replace(`[0]`,``)]=e.getUniformLocation(t,r.name))}return{program:t,uniforms:n}},w=({focal:e=[.5,.5],rotation:t=[1,0],starSpeed:n=.5,density:r=1,hueShift:i=140,disableAnimation:a=!1,speed:o=1,mouseInteraction:s=!0,glowIntensity:u=.3,saturation:d=0,mouseRepulsion:f=!0,repulsionStrength:p=2,twinkleIntensity:m=.3,rotationSpeed:v=.1,autoCenterRepulsion:y=0,transparent:w=!0,lightMode:T=!1,starColors:E,starSize:D=1,flareIntensity:O=1,layers:k=4,direction:A=`forward`,clickWarp:j=!0,intro:M=!0,backgroundColor:N,opacity:P=1,dpr:F,className:I=``,style:L,...R})=>{let z=c.useRef(null),ee=c.useRef(null),B=c.useRef(null),V=Array.isArray(E)?E.filter(Boolean).slice(0,g):[],te={focal:Array.isArray(e)?e:[.5,.5],rotation:Array.isArray(t)?t:[1,0],starSpeed:n,density:Math.max(.01,r),hueShift:i,disableAnimation:a,speed:o,mouseInteraction:s,glowIntensity:Math.max(0,u),saturation:Math.max(0,d),mouseRepulsion:f,repulsionStrength:p,twinkleIntensity:b(m,0,1),rotationSpeed:v,autoCenterRepulsion:Math.max(0,y),transparent:w,lightMode:T,palette:V,starSize:Math.max(0,D),flareIntensity:Math.max(0,O),layers:b(Math.round(k),2,h),reverse:A===`backward`,clickWarp:j,intro:M,backgroundColor:N,opacity:b(P,0,1),dpr:F},H=c.useRef(te);return H.current=te,c.useEffect(()=>{let e=z.current,t=ee.current,n=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e||!t||!n)return;let r=n.getExtension(`KHR_parallel_shader_compile`),i=new Map,a=(e,t,r)=>{let a=x(e,t,r),o=i.get(a);return o||(o={program:S(n,e,t,r),linked:null,done:!1},i.set(a,o)),o},o=(e,t,i,o)=>{let s=a(e,t,i);if(!s.done&&s.program){if(!o&&r&&!n.getProgramParameter(s.program,r.COMPLETION_STATUS_KHR))return null;s.linked=C(n,s.program),s.done=!0}return s.linked},s=H.current;if(!o(s.palette.length>0,!1,!1,!0)){i.forEach(e=>e.program&&n.deleteProgram(e.program));return}let c=n.createBuffer(),l=n.createVertexArray();n.bindVertexArray(l),n.bindBuffer(n.ARRAY_BUFFER,c),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let u=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),d=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,f=new Map,p=(e,t)=>{if(!e)return t;let n=String(e);if(f.has(n))return f.get(n);let r=t;if(u){u.clearRect(0,0,1,1),u.fillStyle=`#000000`,u.fillStyle=n,u.fillRect(0,0,1,1);let[e,t,i]=u.getImageData(0,0,1,1).data;r=[e/255,t/255,i/255]}return f.set(n,r),r},m=new Float32Array(12),h={x:.5,y:.5,inside:!1},g={time:0,gloss:0,depth:0,angle:0,mx:.5,my:.5,active:0,boost:0,reveal:H.current.intro&&!d?0:1},v=0,y=0,w=!0,T=()=>{let e=H.current;e.palette.forEach((e,t)=>m.set(p(e,[1,1,1]),t*3));let r=e.lightMode?e.transparent?3:2:+!!e.transparent,i=p(e.backgroundColor,e.lightMode?[1,1,1]:[0,0,0]),a=g.reveal,s=e.palette.length>0,c=e.autoCenterRepulsion>0||e.mouseRepulsion&&e.repulsionStrength>0&&g.active>0,u=g.boost>0,d=o(s,!1,!1,!0);if(!d)return;let f=(c||u?o(s,c,u,!1):null)??d,h=f.uniforms;n.viewport(0,0,t.width,t.height),n.useProgram(f.program),n.bindVertexArray(l),n.uniform1f(h.uTime,g.time),n.uniform2f(h.uResolution,t.width,t.height),n.uniform2f(h.uFocal,e.focal[0],e.focal[1]),n.uniform2f(h.uRotation,e.rotation[0],e.rotation[1]),n.uniform1f(h.uGloss,g.gloss),n.uniform1f(h.uDepth,g.depth),n.uniform1f(h.uDensity,e.density),n.uniform1f(h.uHueShift,e.hueShift),n.uniform1f(h.uSpeed,e.speed),n.uniform2f(h.uMouse,g.mx,g.my);let _=1+g.boost*5;n.uniform1f(h.uStarGlow,.05*e.glowIntensity*e.starSize/_**.6),n.uniform1f(h.uFlareGain,e.glowIntensity*e.flareIntensity),n.uniform1f(h.uSquash,1-1/(_*_)),n.uniform1f(h.uSaturation,e.saturation),n.uniform1f(h.uMouseRepulsion,+!!e.mouseRepulsion),n.uniform1f(h.uTwinkleIntensity,e.twinkleIntensity),n.uniform1f(h.uRotationAngle,g.angle),n.uniform1f(h.uRepulsionStrength,e.repulsionStrength),n.uniform1f(h.uMouseActiveFactor,g.active),n.uniform1f(h.uAutoCenterRepulsion,e.autoCenterRepulsion),n.uniform1i(h.uLayers,e.layers),n.uniform3fv(h.uColors,m),n.uniform1i(h.uColorCount,e.palette.length),n.uniform1f(h.uWarp,g.boost);let v=Math.min(1,a/.35);n.uniform1f(h.uReveal,v*v*(3-2*v)),n.uniform1f(h.uMode,r),n.uniform3fv(h.uBackground,i),n.uniform1f(h.uOpacity,e.opacity),n.drawArrays(n.TRIANGLES,0,3)},E=e=>{if(v=0,!w||document.hidden)return;let t=H.current,n=y?b((e-y)/1e3,5e-4,.05):1/60;y=e;let r=t.disableAnimation||d?0:1;t.intro&&!d&&g.reveal<1?(g.reveal=Math.min(1,g.reveal+n/_),g.boost=Math.max(g.boost,(1-g.reveal)**2*1.4)):(!t.intro||d)&&(g.reveal=1);let i=t.starSpeed/10*(t.reverse?-1:1);g.time+=n*r,g.gloss+=n*i*r,g.depth+=n*i*t.speed*r*(1+g.boost*14),g.angle+=n*t.rotationSpeed*r,g.boost*=Math.exp(-n*1.3),g.boost<.001&&(g.boost=0);let a=1-Math.exp(-n/.325),o=!t.disableAnimation&&t.mouseInteraction&&h.inside&&!d;o&&(g.mx+=(h.x-g.mx)*a,g.my+=(h.y-g.my)*a);let s=+!!o;g.active+=(s-g.active)*a,Math.abs(s-g.active)<.001&&(g.active=s),T(),r>0||g.boost>0||g.active!==s||g.reveal<1?v=requestAnimationFrame(E):y=0},D=()=>{!v&&w&&!document.hidden&&(v=requestAnimationFrame(E))},O=()=>{let n=H.current,r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=Math.min(n.dpr||window.devicePixelRatio||1,2);t.width=Math.max(1,Math.round(r*a)),t.height=Math.max(1,Math.round(i*a)),T(),D()},k=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;h.inside=r>=0&&i>=0&&r<=n.width&&i<=n.height,h.x=r/Math.max(1,n.width),h.y=1-i/Math.max(1,n.height)},A=e=>{k(e),D()},j=t=>{if(!e.contains(t.target)||H.current.disableAnimation)return;let n=H.current;k(t),h.inside&&n.clickWarp&&!d&&(g.boost=Math.min(1.6,g.boost+1),D())},M=e=>{e.pointerType!==`mouse`&&(h.inside=!1)},N=()=>{h.inside=!1},P=()=>{y=0,D()},F=new ResizeObserver(O);F.observe(e);let I=new IntersectionObserver(e=>{(w=e.some(e=>e.isIntersecting))&&(y=0,D())});I.observe(e),window.addEventListener(`pointermove`,A,{passive:!0}),window.addEventListener(`pointerdown`,j,{passive:!0}),window.addEventListener(`pointerup`,M,{passive:!0}),window.addEventListener(`pointercancel`,M,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,N),document.addEventListener(`visibilitychange`,P),O();let L=s.autoCenterRepulsion>0||s.mouseInteraction&&s.mouseRepulsion,R=s.palette.length>0;(s.clickWarp||s.intro)&&a(R,!1,!0),L&&a(R,!0,!1),L&&s.clickWarp&&a(R,!0,!0);let V=H.current.dpr;return B.current=()=>{let e=H.current;e.dpr===V?(v||T(),D()):(V=e.dpr,O())},()=>{cancelAnimationFrame(v),B.current=null,F.disconnect(),I.disconnect(),window.removeEventListener(`pointermove`,A),window.removeEventListener(`pointerdown`,j),window.removeEventListener(`pointerup`,M),window.removeEventListener(`pointercancel`,M),document.documentElement.removeEventListener(`pointerleave`,N),document.removeEventListener(`visibilitychange`,P),i.forEach(e=>e.program&&n.deleteProgram(e.program)),n.deleteBuffer(c),n.deleteVertexArray(l),t.isConnected||n.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),c.useEffect(()=>{B.current?.()}),l.jsx(`div`,{ref:z,className:`galaxy-container${I?` ${I}`:``}`,style:L,...R,children:l.jsx(`canvas`,{ref:ee,className:`galaxy-canvas`,"aria-hidden":`true`})})};function T({close:e,papers:t,visit:n}){let r=c.useRef(null),[i,a]=c.useState(()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches),[o,s]=c.useState(!1);return c.useEffect(()=>{let e=r.current;return e.showModal(),()=>e.close()},[]),l.jsxs(`dialog`,{ref:r,className:`astrarium`,"aria-label":`星辰知识馆`,onCancel:e,children:[l.jsx(w,{density:1,glowIntensity:.3,flareIntensity:1,starSpeed:.5,mouseRepulsion:!0,clickWarp:!0,intro:!1,rotationSpeed:.012,repulsionStrength:.65,opacity:.8,layers:3,dpr:1,disableAnimation:i}),l.jsx(m,{papers:t,visit:n,hidden:o}),!o&&l.jsx(l.Fragment,{children:l.jsxs(`header`,{children:[l.jsx(`button`,{onClick:e,children:`← 工作台`}),l.jsx(`strong`,{children:`ASTRARIUM`}),l.jsx(`button`,{onClick:()=>a(!i),children:i?`开启星光`:`暂停星光`})]})}),l.jsx(`button`,{className:`sky-hide`,"aria-label":o?`显示界面`:`隐藏界面`,onClick:()=>s(!o),children:o?`＋`:`−`})]})}export{T as default};