{
  const site = document.getElementById("site"),
    cv = site.querySelector("canvas"),
    wordsEl = document.getElementById("words"),
    secs = [...site.querySelectorAll("section")];
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches,
    N = 34000,
    R = Math.random,
    TAU = Math.PI * 2;

  // Drawing helpers: every shape is painted once on a small canvas, then sampled into points
  function pic(f, z) {
    const c = document.createElement("canvas"),
      x = c.getContext("2d"),
      pts = [],
      o = new Float32Array(N * 3);
    c.width = c.height = 600;
    x.fillStyle = x.strokeStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.lineCap = x.lineJoin = "round";
    f(x);
    const d = x.getImageData(0, 0, 600, 600).data;
    for (let j = 0; j < 600; j++)
      for (let i = 0; i < 600; i++) if (d[(j * 600 + i) * 4 + 3] > R() * 250 + 4) pts.push(i, j);
    for (let n = 0; n < N; n++) {
      const k = (((R() * pts.length) / 2) | 0) * 2,
        X = (pts[k] + R() - 300) / 290,
        Y = (300 - pts[k + 1] - R()) / 290;
      o.set([X, Y, (z ? z(X, Y) : 0) + (R() - 0.5) * 0.14], n * 3);
    }
    return o;
  }
  const cut = (x, f) => {
    x.globalCompositeOperation = "destination-out";
    f();
    x.globalCompositeOperation = "source-over";
  };
  const text = (f, s, ...l) =>
    pic((x) => {
      x.font = f.replace("$", s + "px");
      l.forEach((w, i) => x.fillText(w, 300, 300 + (i - (l.length - 1) / 2) * s * 0.92, 584));
    });
  const COND = "800 $ 'Barlow Condensed',sans-serif",
    MARK = "400 $ 'Permanent Marker',sans-serif";
  const dot = (x, a, b, r) => {
    x.beginPath();
    x.arc(a, b, r, 0, TAU);
    x.fill();
  };
  function pad(x) {
    x.beginPath();
    x.moveTo(170, 170);
    x.bezierCurveTo(230, 150, 250, 190, 300, 190);
    x.bezierCurveTo(350, 190, 370, 150, 430, 170);
    x.bezierCurveTo(530, 200, 570, 350, 565, 430);
    x.bezierCurveTo(560, 500, 490, 500, 455, 450);
    x.bezierCurveTo(420, 395, 400, 380, 300, 380);
    x.bezierCurveTo(200, 380, 180, 395, 145, 450);
    x.bezierCurveTo(110, 500, 40, 500, 35, 430);
    x.bezierCurveTo(30, 350, 70, 200, 170, 170);
    x.fill();
    cut(x, () => {
      x.fillRect(145, 215, 24, 84);
      x.fillRect(115, 245, 84, 24);
      [
        [443, 218],
        [443, 296],
        [404, 257],
        [482, 257],
      ].forEach((p) => dot(x, ...p, 15));
      dot(x, 232, 325, 31);
      dot(x, 368, 325, 31);
    });
    dot(x, 232, 325, 19);
    dot(x, 368, 325, 19);
  }
  function sakura(x) {
    for (let i = 0; i < 5; i++) {
      x.save();
      x.translate(300, 310);
      x.rotate((i * TAU) / 5);
      x.globalAlpha = 0.4;
      x.beginPath();
      x.moveTo(0, -26);
      x.bezierCurveTo(-125, -110, -95, -240, -32, -272);
      x.lineTo(0, -232);
      x.lineTo(32, -272);
      x.bezierCurveTo(95, -240, 125, -110, 0, -26);
      x.fill();
      x.globalAlpha = 1;
      x.lineWidth = 5;
      x.stroke();
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(0, -30);
      x.lineTo(0, -105);
      x.stroke();
      dot(x, 0, -112, 8);
      x.restore();
    }
  }
  function phonk(x) {
    for (let i = 0; i < 72; i++) {
      const h = 30 + 95 * Math.pow(Math.abs(Math.sin(i * 0.52) * Math.cos(i * 0.21 + 1)), 0.8);
      x.save();
      x.translate(300, 300);
      x.rotate((i * TAU) / 72);
      x.fillRect(-3, -160 - h, 6, h);
      x.restore();
    }
    x.lineWidth = 4;
    [135, 105, 75].forEach((r) => {
      x.beginPath();
      x.arc(300, 300, r, 0, TAU);
      x.stroke();
    });
    dot(x, 300, 300, 40);
    cut(x, () => dot(x, 300, 300, 9));
  }
  function ride(x) {
    x.globalAlpha = 0.8;
    dot(x, 410, 130, 62);
    cut(x, () => {
      x.globalAlpha = 1;
      dot(x, 382, 112, 56);
    });
    x.globalAlpha = 1;
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(10, 300);
    [
      [90, 225],
      [150, 265],
      [230, 180],
      [310, 270],
      [370, 235],
      [450, 290],
      [520, 250],
      [590, 300],
    ].forEach((p) => x.lineTo(...p));
    x.stroke();
    x.globalAlpha = 0.16;
    x.fill();
    x.globalAlpha = 1;
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(10, 300);
    x.lineTo(590, 300);
    x.stroke();
    x.beginPath();
    x.moveTo(285, 302);
    x.lineTo(40, 585);
    x.lineTo(62, 585);
    x.lineTo(290, 302);
    x.moveTo(315, 302);
    x.lineTo(560, 585);
    x.lineTo(538, 585);
    x.lineTo(310, 302);
    x.fill();
    [
      [315, 6, 2],
      [340, 16, 4],
      [378, 30, 7],
      [435, 48, 11],
      [515, 66, 17],
    ].forEach((a) => x.fillRect(300 - a[2] / 2, a[0], a[2], a[1]));
    for (let i = 0; i < 40; i++) dot(x, R() * 580 + 10, R() * 165 + 10, 1.5);
  }
  function tree(x) {
    (function br(a, b, l, g, w) {
      const c = a + Math.cos(g) * l,
        d = b + Math.sin(g) * l;
      x.globalAlpha = 1;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(a, b);
      x.lineTo(c, d);
      x.stroke();
      if (l < 34) {
        x.globalAlpha = 0.3;
        for (let i = 0; i < 6; i++) dot(x, c + (R() - 0.5) * 62, d + (R() - 0.5) * 50, 4 + R() * 6);
        return;
      }
      br(c, d, l * 0.77, g - 0.42 - R() * 0.12, w * 0.68);
      br(c, d, l * 0.77, g + 0.42 + R() * 0.12, w * 0.68);
    })(300, 575, 130, -Math.PI / 2, 24);
    x.globalAlpha = 0.6;
    x.lineWidth = 4;
    x.beginPath();
    x.ellipse(300, 580, 190, 10, 0, 0, TAU);
    x.stroke();
  }
  function candles(x) {
    [
      [60, 430, 80, 1],
      [125, 390, 95, 1],
      [190, 420, 70, 0],
      [255, 345, 105, 1],
      [320, 290, 90, 1],
      [385, 320, 75, 0],
      [450, 225, 115, 1],
      [515, 150, 110, 1],
    ].forEach((k) => {
      x.fillRect(k[0] - 2, k[1] - 32, 4, k[2] + 64);
      if (k[3]) x.fillRect(k[0] - 20, k[1], 40, k[2]);
      else {
        x.clearRect(k[0] - 20, k[1], 40, k[2]);
        x.lineWidth = 5;
        x.strokeRect(k[0] - 18, k[1], 36, k[2]);
      }
    });
  }
  function plane(x) {
    [
      [560, 70, 40, 290, 200, 350, 1],
      [560, 70, 225, 365, 430, 450, 0.7],
      [205, 375, 212, 500, 285, 410, 0.5],
    ].forEach((p) => {
      x.globalAlpha = p[6];
      x.beginPath();
      x.moveTo(p[0], p[1]);
      x.lineTo(p[2], p[3]);
      x.lineTo(p[4], p[5]);
      x.closePath();
      x.fill();
    });
  }
  function gen(f) {
    const o = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) o.set(f(i), i * 3);
    return o;
  }
  // Two drawn eyes. Points inside an iris carry z near 4, which lets the shader move them as the gaze.
  function eyes(x) {
    [-1, 1].forEach((d) => {
      x.save();
      x.translate(300 + d * 142, 300);
      x.scale(d, 1);
      x.beginPath();
      x.moveTo(-104, 22);
      x.bezierCurveTo(-74, -66, 28, -104, 112, -34);
      x.lineTo(136, -62);
      x.lineTo(126, -18);
      x.bezierCurveTo(118, 2, 108, 8, 102, 14);
      x.bezierCurveTo(60, -66, -32, -52, -88, 20);
      x.closePath();
      x.fill();
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(-52, 86);
      x.quadraticCurveTo(28, 112, 88, 56);
      x.stroke();
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(-62, -66);
      x.quadraticCurveTo(24, -128, 112, -74);
      x.stroke();
      x.beginPath();
      x.moveTo(-96, -112);
      x.quadraticCurveTo(20, -196, 140, -140);
      x.quadraticCurveTo(30, -168, -96, -112);
      x.fill();
      x.restore();
      const a = 300 + d * 142 + d * 6,
        g = x.createLinearGradient(0, 240, 0, 392);
      g.addColorStop(0, "#ffff");
      g.addColorStop(0.55, "#fff7");
      g.addColorStop(1, "#fffc");
      x.fillStyle = g;
      x.beginPath();
      x.ellipse(a, 318, 50, 70, 0, 0, TAU);
      x.fill();
      x.fillStyle = "#fff";
      x.lineWidth = 6;
      x.stroke();
      cut(x, () => {
        x.beginPath();
        x.ellipse(a, 322, 19, 31, 0, 0, TAU);
        x.fill();
        dot(x, a - 20, 286, 16);
        dot(x, a + 20, 354, 8);
      });
      dot(x, a - 20, 286, 10);
    });
  }
  const iris = (x, y) =>
    [-1, 1].some((d) => ((x - (d * 148) / 290) / 0.2) ** 2 + ((y + 18 / 290) / 0.265) ** 2 < 1) ? 4 : 0;
  function tape(x) {
    x.lineWidth = 7;
    x.beginPath();
    x.roundRect(25, 110, 550, 370, 26);
    x.stroke();
    x.globalAlpha = 0.05;
    x.fill();
    x.globalAlpha = 1;
    x.lineWidth = 4;
    x.beginPath();
    x.roundRect(65, 145, 470, 225, 14);
    x.stroke();
    x.beginPath();
    x.moveTo(140, 480);
    x.lineTo(165, 405);
    x.lineTo(435, 405);
    x.lineTo(460, 480);
    x.stroke();
    x.font = "400 66px 'Permanent Marker',sans-serif";
    x.fillText("PHONK", 300, 188);
    x.beginPath();
    x.roundRect(135, 232, 330, 116, 58);
    x.stroke();
    [
      [50, 135],
      [550, 135],
      [50, 455],
      [550, 455],
      [205, 445],
      [395, 445],
    ].forEach((p) => dot(x, ...p, 7));
    [195, 405].forEach((a, i) => {
      x.globalAlpha = 0.35;
      dot(x, a, 290, i ? 46 : 54);
      x.globalAlpha = 1;
      cut(x, () => dot(x, a, 290, 30));
      x.lineWidth = 5;
      x.beginPath();
      x.arc(a, 290, 30, 0, TAU);
      x.stroke();
      for (let k = 0; k < 6; k++) {
        x.save();
        x.translate(a, 290);
        x.rotate((k * TAU) / 6);
        x.fillRect(-4, -30, 8, 14);
        x.restore();
      }
    });
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(249, 320);
    x.lineTo(359, 320);
    x.stroke();
  }
  // Sixteen candles from a list of closing prices, 0 low to 100 high
  const chart = (v) =>
    pic((x) => {
      const Y = (p) => 540 - p * 4.8;
      for (let i = 0; i < 16; i++) {
        const o = v[i],
          c = v[i + 1],
          a = 27.4 + 32.5 * (i + 0.5),
          t = Y(Math.max(o, c)),
          h = Math.max(6, Math.abs(o - c) * 4.8);
        x.globalAlpha = 1;
        x.fillRect(a - 1.5, t - 14 - ((i * 7) % 5) * 4, 3, h + 30 + ((i * 5) % 4) * 7);
        if (c >= o) x.fillRect(a - 11, t, 22, h);
        else {
          x.clearRect(a - 11, t, 22, h);
          x.lineWidth = 4;
          x.strokeRect(a - 9, t + 2, 18, Math.max(3, h - 4));
        }
      }
    });

  // name: [maker, colour one, colour two, motion number]
  const SH = {
    saju: [() => text(COND, 300, "Saju", "Suresh"), [1, 0.9, 0.74], [1, 0.5, 0.14], 0],
    sajuw: [() => text(COND, 142, "Saju Suresh"), [1, 0.9, 0.74], [1, 0.5, 0.14], 0],
    mikey: [() => text(MARK, 172, "MIKEY"), [1, 0.08, 0.1], [1, 0.36, 0.1], 1],
    eyes: [() => pic(eyes, iris), [1, 0.9, 0.74], [1, 0.42, 0.16], 10],
    code: [() => text(COND, 340, "</>"), [1, 0.92, 0.8], [1, 0.6, 0.25], 7],
    candles: [
      () => chart([20, 28, 24, 35, 46, 40, 52, 49, 60, 55, 66, 74, 68, 79, 88, 83, 96]),
      [1, 0.2, 0.12],
      [0.95, 0.9, 0.7],
      8,
    ],
    q0: [
      () => chart([8, 14, 11, 20, 28, 24, 33, 42, 38, 47, 55, 50, 61, 70, 66, 80, 96]),
      [1, 0.2, 0.12],
      [0.95, 0.9, 0.7],
      8,
    ],
    q1: [
      () => chart([40, 33, 38, 30, 36, 29, 35, 31, 42, 40, 53, 60, 57, 70, 78, 86, 98]),
      [1, 0.2, 0.12],
      [0.95, 0.9, 0.7],
      8,
    ],
    q2: [
      () => chart([30, 34, 31, 35, 32, 36, 33, 31, 35, 32, 34, 31, 35, 33, 52, 74, 97]),
      [1, 0.2, 0.12],
      [0.95, 0.9, 0.7],
      8,
    ],
    q3: [
      () => chart([90, 78, 84, 72, 60, 66, 54, 42, 47, 36, 30, 34, 27, 31, 28, 30, 29]),
      [1, 0.2, 0.12],
      [0.95, 0.9, 0.7],
      8,
    ],
    tape: [() => pic(tape), [1, 0.12, 0.12], [1, 0.75, 0.45], 11],
    pad: [() => pic(pad, (x) => -x * x * 0.35), [0.2, 0.75, 0.65], [0.9, 1, 0.8], 2],
    sakura: [() => pic(sakura, (x, y) => (x * x + y * y) * 0.45 - 0.1), [1, 0.32, 0.48], [1, 0.8, 0.78], 3],
    phonk: [() => pic(phonk), [1, 0.06, 0.1], [1, 0.4, 0.2], 4],
    ride: [() => pic(ride, (x, y) => (y < 0 ? -y * 0.7 : -0.25)), [1, 0.5, 0.14], [1, 0.9, 0.7], 5],
    tree: [() => pic(tree, (x) => Math.sin(x * 9) * 0.2), [0.2, 0.62, 0.3], [0.85, 0.95, 0.4], 6],
    plane: [() => pic(plane, (x) => x * 0.3), [1, 0.5, 0.14], [1, 0.92, 0.8], 9],
  };
  const made = {},
    pts = (n) => made[n] || (made[n] = SH[n][0]());
  const SC = [
    { hero: 1 },
    {
      base: "eyes",
      h: "Who’s Mikey?",
      p: "That’s me. It’s my gaming name, and my online friends use it too. I write software and I trade forex.",
      items: [
        ["Software developer", "code", "I develop solutions."],
        ["Forex trader", "candles", "I follow the markets and trade currencies."],
        ["Mikey", "mikey", "It’s my gaming name. My online friends call me this."],
      ],
    },
    {
      quotes: [
        ["The trend is your friend.", "Old market saying"],
        ["Cut your losses short and let your profits run.", "Old market saying"],
        [
          "It never was my thinking that made the big money for me. It always was my sitting.",
          "Edwin Lefèvre, Reminiscences of a Stock Operator",
        ],
        [
          "The elements of good trading are cutting losses, cutting losses, and cutting losses.",
          "Ed Seykota, trader",
        ],
      ],
    },
    {
      base: "tape",
      h: "When I’m bored",
      p: "Games, anime, phonk, night rides and nature. Tap one.",
      items: [
        ["Games", "pad", "When I’m bored, I play."],
        ["Anime", "sakura", "If I’m not playing, I’m watching anime."],
        ["Phonk", "phonk", "I’m a phonk lover."],
        ["Night rides", "ride", "I love night rides."],
        ["Nature", "tree", "“In every walk with Nature one receives far more than he seeks.” John Muir"],
      ],
    },
    { base: "plane" },
  ];

  const gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: still });
  const VS = `attribute vec3 a,b,c,s;uniform sampler2D heat;uniform float m,t,px,pw,md,mp,bu,sp,dim;uniform vec2 sc,p,of;uniform vec3 c1,c2;varying vec4 v;
float hs(float n){return fract(sin(n*12.9898)*43758.5453);}
vec2 ro(vec2 q,float n){float c=cos(n),d=sin(n);return vec2(q.x*c-q.y*d,q.x*d+q.y*c);}
vec3 idle(vec3 q,float i){
if(i<.5){q.z+=.08*sin(q.x*4.-t*2.);q.y+=.03*sin(q.x*4.-t*2.);}
else if(i<1.5){float g=step(.75,hs(floor(t*4.)));q.x+=g*.25*(hs(floor(q.y*14.)+floor(t*12.))-.5);}
else if(i<2.5){q.xy=ro(q.xy,.12*sin(t*2.));q.y+=.08*sin(t*2.6);}
else if(i<3.5){if(s.x>.9){float f=fract(s.y+t*.1);q=vec3(s.z*2.6-1.3+.2*sin(t+s.y*20.),1.3-2.6*f,s.y-.5);}else q.xy=ro(q.xy,t*.15);}
else if(i<4.5)q.xy*=1.+.2*pow(abs(sin(t*4.2-length(q.xy)*1.6)),8.);
else if(i<5.5){if(abs(q.x)<.06&&q.y<-.03){float u=fract(sqrt(-q.y)-.17+t*.45)*.83+.17,y=-u*u;q.x*=y/q.y;q.y=y;}}
else if(i<6.5)q.x+=.05*(q.y+1.)*(q.y+1.)*sin(t*1.3+q.y*1.5)+.02*sin(t*5.+s.x*30.)*step(-.2,q.y);
else if(i<7.5){float w=(q.x-1.3*sin(t*1.2))*4.;q.z+=.6*exp(-w*w);}
else if(i<8.5)q.y+=.08*sin(t*2.+floor((q.x+.94)*4.46)*1.9);
else if(i<9.5){if(s.x>.88){float f=fract(s.y+t*.4);q=vec3(-.25-f*1.3,-.3-f*.75+.15*f*sin(s.z*40.+t),0.);}q.y+=.08*sin(t*1.6);}
else if(i<10.5){float bl=smoothstep(.965,1.,sin(t*.9))+smoothstep(.985,1.,sin(t*.9+.35));if(q.z>2.){q.z-=4.;q.xy+=mix(vec2(.07*sin(t*.5),.02*sin(t*.8)),clamp((p-of)/sc,-1.3,1.3)*vec2(.085,.06),pw);}if(q.y<.27)q.y=mix(q.y,-.2+.05*q.y,min(bl,1.)*.93);}
else{vec2 r=q.xy-vec2(sign(q.x)*.362,.034);if(length(r)<.19)q.xy+=ro(r,-t*1.6)-r;}
return q+.008*sin(t*1.3+s*40.);}
float sway(float i){return i<.5?.3:i>9.5&&i<10.5?.5:1.;}
float burn(vec3 q){float h=texture2D(heat,q.xy/2.4+.5).r;return smoothstep(s.x*.55,s.x*.55+.45,h);}
vec3 name(vec3 q,float k){float e=sin(k*3.1416);vec3 n=mix(idle(q,0.),idle(c,1.),k);n+=e*vec3(.16*sin(s.y*40.+t*3.)+.1*(s.z-.5),.08+.5*s.y*s.y,.9*(s.z-.3));return n;}
void main(){float kb=0.,eb=0.;vec3 A,B,q;if(mp<.5)A=name(a,burn(a));else A=idle(a,mp);if(md<.5){kb=burn(b);eb=sin(kb*3.1416);B=name(b,kb);}else B=idle(b,md);float k=smoothstep(0.,1.,clamp(m*1.7-s.x*.7,0.,1.)),j=sin(k*3.1416),z=1.;q=mix(A,B,k);
float an=j*(2.2+s.y*1.5);q.xz=ro(q.xz,an);q+=j*.45*vec3(sin(q.y*4.+s.y*3.),cos(q.x*4.+s.z*3.),sin(s.x*9.));
float n=sin(t*.5)*.22*mix(sway(mp),sway(md),k)+sp;q.xz=vec2(q.x*cos(n)+q.z*sin(n),q.z*cos(n)-q.x*sin(n));
float w=3.2-min(q.z,1.8);vec2 g=q.xy*3.2/w,o=(p-of)/sc,h=g-o;float l=length(h)+.001,W=pw*exp(-l*l*7.),big=1.;z*=clamp(.75+q.z*.55,.3,1.3);
if(md<.5)g+=h/l*pw*.035*sin(l*18.-t*8.)*exp(-l*2.8);
else if(md<1.5)g.x+=pw*exp(-h.y*h.y*30.)*(hs(floor(q.y*24.)+floor(t*14.))-.5)*1.1;
else if(md<2.5){g=mix(g,(floor(g/.12)+.5)*.12,min(1.,W*1.6));big+=W;}
else if(md<3.5)g=o+ro(h,W*3.4)*(1.+W*.5);
else if(md<4.5)g+=h/l*W*(.2+.45*abs(sin(t*8.4)));
else if(md<5.5){z*=mix(1.,.25+2.2*exp(-l*l*6.),pw);big+=W*.6;}
else if(md<6.5){if(s.y>.45)g+=W*vec2(.3*sin(t*1.7+s.x*40.),.1+.5*fract(s.z+t*.35));z*=1.+W;}
else if(md<7.5)g=o+ro(h,W*2.*sin(t*1.5))*(1.-W*.6);
else if(md<8.5)g.y+=pw*exp(-h.x*h.x*35.)*.35*(q.y+1.);
else if(md<9.5)g+=clamp(o,-1.,1.)*.35*pw*(s.x>.88?.3:1.);
else if(md<10.5)z*=1.+W*.5;
else g+=h/l*W*.12*sin(t*20.+q.y*30.);
vec2 y=g-o;g+=normalize(y+.001*(s.xy-.5))*bu*(.15+1.9*s.x*s.x);
vec3 col=mix(c1,c2,smoothstep(-.8,.8,q.x*.75+q.y*.6+.25*sin(t*.5)+(s.z-.5)*.5));float gx=smoothstep(-.8,.8,q.x+(s.z-.5)*.4);col=mix(col,mix(vec3(1.,.08,.1),vec3(1.,.36,.1),gx),kb);col=mix(col,vec3(1.,.8,.5),eb*.75);big+=eb*.5;z*=1.+eb*.7;col=mix(col,vec3(1.),.75*step(.94,s.z));
float al=(.7+.3*sin(t*2.+s.z*60.))*.85*z,ps=(1.+s.y*s.y*1.8)*big;
if(s.x<.022){ps*=17.;al*=.05;}
gl_Position=vec4(g*sc+of,0.,1.);gl_PointSize=px*ps*3.2/w;v=vec4(col,al*dim);}`;
  const SILK = `attribute vec2 a;uniform float t,px,pw,seed,hz;uniform vec2 p;varying vec4 v;
void main(){float k=a.y*2.-1.,side=sign(k),e=pow(a.x,2.2),s=.012+1.9*e,ln=floor(a.y*46.);
float bend=.55*sin(t*.13+seed)+p.x*.45*pw;vec2 vp=vec2(bend*.55,hz);
vec2 g=vp+vec2((k*1.15+side*.16)*s-bend*s*.45,-.62*s+.05*fract(ln*.37)*s);g.x+=bend*.5*pow(1.-a.x,3.)*.4;
float h=fract(sin(ln*91.7)*437.5),f=fract(a.x*1.1+side*t*(.16+.14*h)+h*7.);float beam=smoothstep(.0,.35,f)*smoothstep(1.,.36,f);if(side>0.)beam=smoothstep(.45,1.,f);else beam=smoothstep(.55,0.,f);
gl_Position=vec4(g,0.,1.);gl_PointSize=px*(.9+3.2*e);v=vec4(side>0.?vec3(1.,.07,.06):vec3(1.,.86,.62),(.05+.75*beam)*(.35+.65*h)*(1.-.75*e)*step(.12,h)*smoothstep(0.,.3,a.x));}`;
  const FS =
    "precision mediump float;varying vec4 v;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(v.rgb*smoothstep(1.,.0,r)*v.a*1.5,1.);}";
  function prog(vs, names) {
    const g = gl.createProgram();
    [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, FS],
    ].forEach(([k, s]) => {
      const o = gl.createShader(k);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      gl.attachShader(g, o);
    });
    gl.linkProgram(g);
    const u = {};
    names.split(" ").forEach((n) => (u[n] = gl.getUniformLocation(g, n)));
    return { g, u };
  }
  function start() {
    const P = prog(VS, "m t px pw md mp bu sp dim sc p of c1 c2 heat"),
      Q = prog(SILK, "t px pw seed hz p");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const bufs = {};
    function put(n, d) {
      bufs[n] = bufs[n] || gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[n]);
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    }
    function bind(pr, n, at, size) {
      const l = gl.getAttribLocation(pr.g, at);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[n]);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0);
    }
    const SU = 420,
      SV = 46,
      sg = new Float32Array(SU * SV * 2);
    for (let i = 0; i < SU * SV; i++) sg.set([((i % SU) + R()) / SU, ((i / SU) | 0) / (SV - 1)], i * 2);
    put("silk", sg);
    put(
      "s",
      gen(() => [R(), R(), R()]),
    );
    put(
      "a",
      gen(() => [(R() - 0.5) * 5, (R() - 0.5) * 5, (R() - 0.5) * 2]),
    );
    // Heat map over the name: 0 shows Saju Suresh, 1 shows MIKEY. "home" is what each cell cools back to.
    const G = 64,
      heat = new Float32Array(G * G),
      home = new Float32Array(G * G),
      hb = new Uint8Array(G * G);
    let wave = null,
      rest = 0,
      last = null,
      flip = 0;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ].forEach((a) => gl.texParameteri(gl.TEXTURE_2D, ...a));
    // Give every particle a place in both names at about the same distance from the left, so a sweep changes only what it touches
    function pair(n) {
      const A = pts(n),
        M = pts("mikey"),
        by = (X) => Array.from({ length: N }, (_, i) => i).sort((i, j) => X[i * 3] - X[j * 3]),
        ia = by(A),
        im = by(M),
        o = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) o[ia[i] * 3 + k] = M[im[i] * 3 + k];
      put("c", o);
    }
    function burn(dt) {
      const toUnit = (v) => [((v[0] - lay[0]) * W) / 2 / lay[2], ((v[1] - lay[1]) * H) / 2 / lay[2]];
      let c = null;
      if (over) {
        rest = 0;
        c = toUnit(p);
      } else {
        rest += dt;
        const k = (rest - 4) % 7;
        if (rest > 4 && k < 2.4) c = [-1.35 + k * 1.13, 0.3 * Math.sin(k * 3.2) * (wide ? 0.35 : 1)];
      }
      if (wave) {
        wave.r += dt * 1.9;
        if (wave.r > 3.2) wave = null;
      }
      const a = c && (last || c);
      for (let j = 0; j < G; j++)
        for (let i = 0; i < G; i++) {
          const n = j * G + i,
            x = ((i + 0.5) / G - 0.5) * 2.4,
            y = ((j + 0.5) / G - 0.5) * 2.4;
          if (wave && Math.hypot(x - wave.x, y - wave.y) < wave.r) home[n] = wave.to;
          heat[n] += (home[n] - heat[n]) * (still ? 1 : Math.min(1, dt * (wave ? 5 : 0.9)));
          if (c && !wave) {
            const dx = c[0] - a[0],
              dy = c[1] - a[1],
              L = dx * dx + dy * dy,
              f = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0,
              ex = x - a[0] - dx * f,
              ey = (y - a[1] - dy * f) * (wide ? 0.7 : 0.8),
              w = Math.exp(-(ex * ex + ey * ey) * 16);
            heat[n] += (1 - home[n] - heat[n]) * Math.min(1, w * Math.sqrt(L) * 3.5);
          }
          hb[n] = heat[n] * 255;
        }
      last = c;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, G, G, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, hb);
    }
    function tapName(x, y) {
      flip ^= 1;
      wave = { x, y, r: still ? 9 : 0, to: flip };
      const h = secs[0].querySelector("h1");
      h.textContent = flip ? "But call me Mikey" : "Hey, I’m Saju Suresh";
      if (still) frame(0);
    }
    // Detail levels: sharpest pixel ratio allowed, share of the particles drawn
    const LEVELS = [
      [2, 1],
      [1.5, 0.8],
      [1.15, 0.6],
      [0.9, 0.42],
    ];
    let level = 0,
      T0 = 0;
    let scene = 0,
      sel = [0, -1, 0, -1, -1],
      W = 1,
      H = 1,
      wide = false,
      cur,
      prev,
      want,
      m = still ? 1 : 0,
      t = 0,
      lt = 0,
      p = [9, 9],
      q = [9, 9],
      pw = 0,
      over = 0,
      bu = 0,
      sp = 0,
      spin = 0,
      paired = null,
      orbit = 0.5,
      lay = null,
      c1 = [0, 0, 0],
      c2 = [0, 0, 0],
      down = null,
      hot = false;
    const target = () =>
      scene == 0
        ? wide
          ? "sajuw"
          : "saju"
        : SC[scene].quotes
          ? "q" + sel[scene]
          : sel[scene] < 0
            ? SC[scene].base
            : SC[scene].items[sel[scene]][1];
    function size() {
      W = site.clientWidth;
      H = site.clientHeight;
      wide = W > H && W >= 560;
      const D = Math.min(devicePixelRatio || 1, LEVELS[level][0]);
      cv.width = W * D;
      cv.height = H * D;
      cv.D = D;
      lay = null;
      site.scrollTop = scene * H;
      want = target();
      if (wide !== paired) {
        paired = wide;
        pair(wide ? "sajuw" : "saju");
      }
      if (cur == "saju" || cur == "sajuw") {
        if (scene == 0 && cur != want) {
          cur = prev = want;
          put("a", pts(cur));
          put("b", pts(cur));
        }
      }
      if (still) frame(0);
    }
    // Where the current shape sits: centre x and y (-1 to 1) and half its size in pixels
    function place() {
      if (scene == 0)
        return wide
          ? [0, H < 480 ? 0.3 : 0.12, Math.min(W * 0.42, H * 0.8)]
          : [0, 0.24, Math.min(W * 0.44, H * 0.25)];
      if (wide)
        return scene == 2 ? [0.4, 0.02, Math.min(W * 0.24, H * 0.4)] : [0.38, 0, Math.min(W * (W < 900 ? 0.15 : 0.17), H * 0.32)];
      // Upright screens: fill the space above the text, leaving a row for the words above and below the shape
      const box = secs[scene].firstElementChild,
        words = SC[scene].items ? 56 : 0,
        top = 20 + words,
        bottom = box.offsetTop - 16 - words;
      const r = Math.max(40, Math.min(W * (scene == 2 ? 0.42 : 0.36), (bottom - top) / 2, H * 0.26));
      return [0, 1 - (top + bottom) / H, want == "ride" ? r * 0.8 : r];
    }
    function label() {
      const S = SC[scene];
      if (S.quotes) {
        const b = secs[scene].querySelector("div>div"),
          k = S.quotes[sel[scene]];
        b.children[0].textContent = "“" + k[0] + "”";
        b.children[1].textContent = k[1];
        return;
      }
      if (!S.items) return;
      const i = sel[scene],
        box = secs[scene].firstElementChild;
      box.children[0].textContent = i < 0 ? S.h : S.items[i][0];
      box.children[1].textContent = i < 0 ? S.p : S.items[i][2];
      [...wordsEl.children].forEach((b, k) => (b.textContent = k == i ? "Back" : S.items[k][0]));
    }
    function pick(i) {
      sel[scene] = sel[scene] == i ? -1 : i;
      if (!still) bu = Math.max(bu, 0.25);
      label();
      want = target();
      redraw();
    }
    // With reduced motion nothing runs between taps, so draw one new frame
    function redraw() {
      if (still) {
        lay = null;
        frame(0);
      }
    }
    function build() {
      wordsEl.replaceChildren(
        ...(SC[scene].items || []).map((it, i) => {
          const b = document.createElement("button");
          b.textContent = it[0];
          b.onclick = () => pick(i);
          b.onpointerenter = () => (hot = true);
          b.onpointerleave = () => (hot = false);
          return b;
        }),
      );
      hot = false;
      label();
    }
    function words() {
      const all = [...wordsEl.children],
        n = all.length;
      if (!n) return;
      const x0 = ((lay[0] + 1) * W) / 2,
        y0 = ((1 - lay[1]) * H) / 2,
        above = n >> 1;
      all.forEach((b, i) => {
        const w = b.offsetWidth / 2,
          on = sel[scene] == i;
        let x, y, s, o;
        if (wide) {
          const a = orbit + (i * TAU) / n,
            z = (Math.sin(a + 0.8) + 1) / 2;
          s = on ? 1.2 : 0.86 + 0.2 * z;
          o = 0.62 + 0.38 * z;
          x = x0 + Math.cos(a) * lay[2] * 1.6;
          y = y0 + Math.sin(a) * lay[2] * 1.32;
        } else {
          const up = i < above,
            row = up ? above : n - above,
            k = up ? i : i - above;
          s = on ? 1.15 : 1;
          o = 0.9;
          x = W / 2 + (k - (row - 1) / 2) * Math.min(W / row, 190) + Math.sin(t * 0.9 + i * 2) * 5;
          y = y0 + (up ? -1 : 1) * (lay[2] * (want == "ride" ? 1.22 : 1) + 30) + Math.sin(t * 1.3 + i * 1.7) * 5;
        }
        x = Math.max(w * s + (wide ? W * 0.4 : 4), Math.min(W - w * s - 4, x));
        b.style.transform = `translate(${x - w}px,${y - b.offsetHeight / 2}px) scale(${s})`;
        b.style.opacity = on ? 1 : o;
      });
    }
    // Drop detail when frames take too long. If that does not help (a browser capped at 30 frames a second), put it back.
    const slow = { n: 0, sum: 0, before: 0, done: still };
    function watch(ms) {
      if (slow.done || ms > 250 || T0++ < 60) return;
      slow.sum += ms;
      if (++slow.n < 45) return;
      const avg = slow.sum / slow.n;
      slow.n = slow.sum = 0;
      if (slow.before && avg > slow.before * 0.92) {
        level--;
        slow.done = true;
        size();
        return;
      }
      if (avg > 21 && level < LEVELS.length - 1) {
        slow.before = avg;
        level++;
        T0 = 40;
        size();
      } else slow.before = 0;
    }
    function frame(n) {
      const T = n / 1000,
        ms = (T - lt) * 1000,
        dt = Math.min(0.05, Math.max(0, T - lt));
      lt = T;
      t += dt;
      if (!still) requestAnimationFrame(frame);
      if (document.hidden) return;
      watch(ms);
      if ((still && cur != want) || cur === undefined) {
        cur = want;
        prev = prev || want;
        put("b", pts(cur));
        if (still) {
          put("a", pts(cur));
          prev = cur;
        }
        m = still ? 1 : 0;
        c1 = [...SH[cur][1]];
        c2 = [...SH[cur][2]];
      }
      if (m < 1) m = Math.min(1, m + dt / 1.9);
      else if (want != cur) {
        put("a", pts(cur));
        put("b", pts(want));
        prev = cur;
        cur = want;
        m = 0;
      }
      bu *= Math.exp(-dt * 2.6);
      sp += spin * dt;
      spin *= Math.exp(-dt * 2);
      sp *= Math.exp(-dt * 0.6);
      orbit += (hot ? 0 : 0.14 + spin) * dt;
      const L = place();
      lay = lay ? lay.map((v, i) => v + (L[i] - v) * Math.min(1, dt * 3.5)) : L;
      const e = Math.min(1, dt * 3);
      for (let i = 0; i < 3; i++) {
        c1[i] += (SH[cur][1][i] - c1[i]) * e;
        c2[i] += (SH[cur][2][i] - c2[i]) * e;
      }
      for (let i = 0; i < 2; i++) q[i] += (p[i] - q[i]) * Math.min(1, dt * 11);
      pw += ((over ? 1 : 0) - pw) * Math.min(1, dt * 5);
      if (scene == 0 || (SH[prev][3] == 0 && m < 1)) burn(dt);
      const D = cv.D,
        grain = (H < 480 ? 0.85 : 1.1) * Math.max(0.6, Math.min(2.2, (lay[2] / 150) ** 0.7));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0.035, 0.027, 0.024, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(Q.g);
      bind(Q, "silk", "a", 2);
      let u = Q.u;
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.px, D * (wide ? 1.3 : 1));
      gl.uniform1f(u.pw, pw);
      gl.uniform1f(u.seed, scene * 1.7);
      gl.uniform1f(u.hz, wide ? -0.4 : -0.22);
      gl.uniform2f(u.p, q[0], q[1]);
      gl.drawArrays(gl.POINTS, 0, SU * SV);
      gl.useProgram(P.g);
      bind(P, "a", "a", 3);
      bind(P, "b", "b", 3);
      bind(P, "c", "c", 3);
      bind(P, "s", "s", 3);
      u = P.u;
      const f = { m, t, px: D * grain, pw, md: SH[cur][3], mp: SH[prev][3], bu, sp, dim: wide ? 0.95 : 1 };
      for (const k in f) gl.uniform1f(u[k], f[k]);
      gl.uniform2f(u.sc, (2 * lay[2]) / W, (2 * lay[2]) / H);
      gl.uniform2f(u.of, lay[0], lay[1]);
      gl.uniform2f(u.p, q[0], q[1]);
      gl.uniform3fv(u.c1, c1);
      gl.uniform3fv(u.c2, c2);
      gl.drawArrays(gl.POINTS, 0, ((wide ? N : 26000) * LEVELS[level][1]) | 0);
      words();
    }
    const at = (e) => {
      const r = site.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2];
    };
    function release(tap) {
      if (!down) return;
      const d = down;
      down = null;
      if (tap && scene == 0)
        tapName(((d.n[0] - lay[0]) * W) / 2 / lay[2], ((d.n[1] - lay[1]) * H) / 2 / lay[2]);
    }
    site.addEventListener("pointermove", (e) => {
      const n = at(e);
      if (pw < 0.05) q = [...n];
      p = n;
      over = 1;
      if (down) {
        const dx = e.clientX - down.x;
        if (Math.hypot(e.clientX - down.x0, e.clientY - down.y0) > 10) down.moved = true;
        if (down.moved && scene) spin = Math.max(-5, Math.min(5, spin + dx * 0.02));
        down.x = e.clientX;
      }
    });
    site.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button,a")) return;
      const n = at(e);
      if (e.pointerType != "mouse") q = [...n];
      p = n;
      over = 1;
      last = null;
      down = { n, x: e.clientX, x0: e.clientX, y0: e.clientY };
    });
    addEventListener("pointerup", (e) => {
      release(down && !down.moved);
      if (e.pointerType != "mouse") over = 0;
    });
    site.addEventListener("pointercancel", () => {
      release(false);
      over = 0;
    });
    site.addEventListener("pointerleave", () => {
      over = 0;
    });
    site.addEventListener("contextmenu", (e) => {
      if (!e.target.closest("a")) e.preventDefault();
    });
    const go = (i) =>
      site.scrollTo({
        top: Math.max(0, Math.min(SC.length - 1, i)) * H,
        behavior: still ? "auto" : "smooth",
      });
    addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const onControl = e.target.closest("button,a");
      const to =
        {
          ArrowDown: scene + 1,
          PageDown: scene + 1,
          ArrowUp: scene - 1,
          PageUp: scene - 1,
          Home: 0,
          End: SC.length - 1,
        }[e.key] ?? (e.key == " " && !onControl ? scene + (e.shiftKey ? -1 : 1) : null);
      if (to !== null) {
        e.preventDefault();
        go(to);
      } else if (e.key == "Enter" && !onControl && scene == 0) tapName(0, 0);
    });
    document.getElementById("down").onclick = () => go(1);
    site.addEventListener(
      "scroll",
      () => {
        if (site.clientHeight != H) return; // mid-resize: size() puts the current scene back
        const i = Math.max(0, Math.min(SC.length - 1, Math.round(site.scrollTop / H)));
        if (i != scene) {
          scene = i;
          want = target();
          build();
          if (still) {
            lay = null;
            frame(0);
          }
        }
      },
      { passive: true },
    );
    document.getElementById("next").onclick = () => {
      sel[2] = (sel[2] + 1) % SC[2].quotes.length;
      label();
      want = target();
      redraw();
    };
    [1, 2, 3].forEach((i) => {
      scene = i;
      label();
    });
    scene = 0;
    const ro = new ResizeObserver(size);
    ro.observe(site);
    size();
    if (!still) requestAnimationFrame(frame);
    let w = Object.keys(SH);
    (function warm() {
      const n = w.shift();
      if (n) {
        pts(n);
        setTimeout(warm, 30);
      }
    })();
  }
  cv.addEventListener("webglcontextlost", (e) => e.preventDefault());
  cv.addEventListener("webglcontextrestored", () => location.reload());
  if (!gl) document.documentElement.classList.remove("live");
  else
    Promise.race([
      Promise.all(
        ["800 100px 'Barlow Condensed'", "400 100px 'Permanent Marker'"].map((f) => document.fonts.load(f)),
      ),
      new Promise((r) => setTimeout(r, 1500)),
    ]).then(start, start);
}
