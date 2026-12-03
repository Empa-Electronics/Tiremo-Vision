// Generates the system pages (systems/*.html) and capabilities.html from assets/js/data.js.
// Run from the portfolio folder after editing the data:  node tools/build.js
// index.html is written by hand and reads the same data file in the browser.

const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const { SYSTEMS, BENTO } = require(path.join(ROOT, "assets/js/data.js"));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L = (id) => id.toUpperCase();
const sysByLetter = (l) => SYSTEMS.find((s) => s.id === l.toLowerCase());

// ------------------------------------------------------------------ shared chrome
function head({ title, desc, root }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<script>document.documentElement.classList.add("js")</script>
<link rel="icon" href="${root}assets/logo-tiremo-vision-light.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/css/site.css">
</head>`;
}
function gnav(root, current) {
  const links = [["Systems", `${root}index.html#systems`], ["Capabilities", `${root}capabilities.html`],
    ["Platforms", `${root}index.html#platforms`], ["How we work", `${root}index.html#process`]];
  return `<header class="gnav">
  <div class="wide">
    <a class="brand" href="${root}index.html" aria-label="Tiremo Vision home">
      <img class="empa" src="${root}assets/logo-empa.svg" alt="Empa Electronics">
      <span class="bar" aria-hidden="true"></span>
      <span class="tv-wrap"><img class="tv" src="${root}assets/logo-tiremo-vision-light.svg" alt="Tiremo Vision"></span>
    </a>
    <nav aria-label="Site">
${links.map(([t, h]) => `      <a href="${h}"${t === current ? ' aria-current="page"' : ""}>${t}</a>`).join("\n")}
    </nav>
    <a class="pill sm" href="${root}index.html#contact">Contact us</a>
  </div>
</header>`;
}
function lnav(title, items, root) {
  return `<div class="lnav">
  <div class="wide">
    <a class="lt" href="#top">${esc(title)}</a>
    <nav aria-label="On this page">
${items.map(([t, h]) => `      <a href="#${h}">${t}</a>`).join("\n")}
    </nav>
    <a class="pill sm ghost" href="${root}index.html#contact">Talk to us</a>
  </div>
</div>`;
}
function footer(root) {
  return `<footer>
  <div class="wide">
    <div class="fb"><img src="${root}assets/logo-empa.svg" alt="Empa Electronics"><span>Tiremo Vision · Edge AI on AMD adaptive SoCs</span></div>
    <div>Figures measured on our boards or taken from post-route reports. Product names are trademarks of their respective owners.</div>
  </div>
</footer>
<script src="${root}assets/js/site.js"></script>
</body>
</html>
`;
}
function ctaBand(root, head, sub) {
  return `  <section class="cta-band">
    <div class="wrap reveal">
      <p class="eyebrow">Get in touch</p>
      <h2 class="headline">${head}</h2>
      <p class="sub">${esc(sub)}</p>
      <div class="ctas">
        <a class="pill" href="${root}index.html#contact">Talk to our engineers</a>
        <a class="more" href="${root}index.html#systems">See all systems</a>
      </div>
    </div>
  </section>`;
}

// numbers that can count up: "3.2 s", "60 FPS" (one number, no other digits)
function valueHTML(v) {
  const m = String(v).match(/^(\d+(?:\.\d+)?)(\D*)$/);
  return m ? `<span class="cu">${m[1]}</span>${esc(m[2])}` : esc(v);
}
const ICON_CHECK = `<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11"/><path d="M8.5 13.5l3 3 6-7"/></svg>`;
const ICON_NEXT = `<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11"/><path d="M9 13h8M13.5 9l4 4-4 4"/></svg>`;

// ------------------------------------------------------------------ system pages
fs.mkdirSync(path.join(ROOT, "systems"), { recursive: true });
SYSTEMS.forEach((s, i) => {
  const root = "../";
  const prev = SYSTEMS[(i + SYSTEMS.length - 1) % SYSTEMS.length], next = SYSTEMS[(i + 1) % SYSTEMS.length];
  const caps = BENTO.filter((b) => b.s.includes(L(s.id)));
  const dev = s.development;
  const n = s.perf.length;

  const html = `${head({ title: `${s.title} · Tiremo Vision`, desc: s.tagline, root })}
<body class="page-sub" data-tint="${s.id}">
<a class="skip" href="#overview">Skip to content</a>
${gnav(root, "Systems")}
${lnav(s.title, [["Overview", "overview"], ["How it works", "how"], ["Performance", "performance"], ["Development", "development"], ["Specs", "specs"]], root)}

<main id="top">
  <!-- HERO -->
  <div class="sys-hero" data-tint="${s.id}">
    <div class="wrap">
      <a class="crumb rv" href="${root}index.html#systems">‹ All systems</a>
      <p class="eyebrow rv">${esc(s.platform)}</p>
      <h1 class="display rv">${esc(s.title)}</h1>
      <p class="sub rv">${esc(s.tagline)}</p>
      <div class="chips rv">${s.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
    </div>
    <div class="wrap">
      <div class="hero-metric rv in-view">
        <div class="v grad">${valueHTML(s.metric.v)}</div>
        <div class="lb"><div class="l">${esc(s.metric.l)}</div><div class="m">${esc(s.marketLabel)}</div></div>
      </div>
    </div>
  </div>

  <!-- OVERVIEW -->
  <section id="overview" style="padding-top:40px">
    <div class="wrap">
      <p class="lit-p" data-lit>${esc(s.summary)}</p>
      <div class="hls">
${s.highlights.map((h, k) => `        <div class="hl-card reveal" style="--d:${((k % 2) * 0.08).toFixed(2)}s"><span class="n">${k + 1}</span><p>${esc(h)}</p></div>`).join("\n")}
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section id="how" class="alt">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">How it works</p>
      <h2 class="headline">From the sensor<br>to the result.</h2>
      <p class="sub">Every block below runs on the board. Follow one frame through the system.</p>
    </div>
    <div class="wide">
      <figure class="diagram-card reveal" style="margin:0">
        <img src="${root}assets/diagrams/${s.id}.svg" alt="${esc(s.diagramAlt)}" loading="lazy">
      </figure>
    </div>
    <div class="wrap">
      <div class="pipe">
        <span class="fill" aria-hidden="true"></span>
        <ol>
${s.steps.map((t, k) => `          <li><span class="n" aria-hidden="true">${k + 1}</span><p>${esc(t)}</p></li>`).join("\n")}
        </ol>
      </div>
    </div>
  </section>

  <!-- PERFORMANCE -->
  <section id="performance">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">Performance</p>
      <h2 class="headline">Measured<br>on the board.</h2>
      <p class="sub">Each figure comes with the conditions it was measured under.</p>
    </div>
    <div class="wide">
      <div class="perf-grid n${n}">
${s.perf.map(([k, v, c], j) => `        <div class="pt reveal" style="--d:${((j % 3) * 0.08).toFixed(2)}s"><div class="k">${esc(k)}</div><div class="v grad${String(v).length > 13 ? " long" : ""}">${valueHTML(v)}</div><p class="c">${esc(c)}</p></div>`).join("\n")}
      </div>
${s.accuracy ? `      <div class="acc reveal">
        <h3>INT8 against FP32</h3>
        <p class="note">${esc(s.accuracy.note)}.</p>
        <table><thead><tr>${s.accuracy.rows[0].map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>${s.accuracy.rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      </div>` : ""}
    </div>
  </section>

  <!-- DEVELOPMENT -->
  <section id="development" class="dark-sec">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">Development</p>
      <h2 class="headline">How we<br>built it.</h2>
    </div>
    <div class="wide">
${dev.text.map((p) => `      <p class="dev-text reveal">${esc(p)}</p>`).join("\n")}
${dev.solved.length ? `      <p class="solved-h reveal">${esc(dev.solvedIntro || "Along the way")}</p>
      <div class="solved">
${dev.solved.map((t, k) => `        <div class="reveal" style="--d:${((k % 2) * 0.08).toFixed(2)}s">${ICON_CHECK}<p>${esc(t)}</p></div>`).join("\n")}
      </div>` : ""}
${dev.next ? `      <div class="next-call reveal">${ICON_NEXT}<div><div class="k">Next</div><p>${esc(dev.next.replace(/^Next,\s*/, "").replace(/^./, (c) => c.toUpperCase()))}</p></div></div>` : ""}
    </div>
  </section>

  <!-- CAPABILITIES USED -->
  <section id="capabilities-used">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">Capabilities</p>
      <h2 class="headline">What this system<br>puts to work.</h2>
    </div>
    <div class="wide">
      <div class="caps">
${caps.map((b, k) => `        <a class="cap reveal" style="--d:${((k % 3) * 0.08).toFixed(2)}s" href="${root}capabilities.html#${b.id}"><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p><span class="go">In ${b.s.length} of ${SYSTEMS.length} systems</span></a>`).join("\n")}
      </div>
    </div>
  </section>

  <!-- SPECS -->
  <section id="specs" class="alt">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">Specifications</p>
      <h2 class="headline">The details.</h2>
    </div>
    <div class="wide">
      <div class="spec-grid">
        <div class="reveal">
          <table class="spec"><tbody>
${s.specs.map(([k, v]) => `            <tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("\n")}
          </tbody></table>
        </div>
        <div class="bench reveal" style="--d:.1s">
          <h3>On the bench</h3>
          <ul>
${s.setup.map((t) => `            <li>${esc(t)}</li>`).join("\n")}
          </ul>
        </div>
      </div>
      <div class="res reveal">
        <h3>Resources</h3>
        <ul>
${s.resources.map((r) => `          <li>${r.links.map((l) => `<a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join(", ")}<br>${esc(r.d.replace(/^./, (c) => c.toUpperCase()))}</li>`).join("\n")}
        </ul>
      </div>
    </div>
  </section>

  <!-- PREVIOUS / NEXT -->
  <section style="padding:90px 0 40px">
    <div class="wide">
      <div class="pn">
        <a class="reveal" data-tint="${prev.id}" href="${prev.slug}.html"><span class="dir">‹ Previous system</span><h3>${esc(prev.title)}</h3><div class="v grad">${esc(prev.metric.v)}</div></a>
        <a class="nx reveal" style="--d:.08s" data-tint="${next.id}" href="${next.slug}.html"><span class="dir">Next system ›</span><h3>${esc(next.title)}</h3><div class="v grad">${esc(next.metric.v)}</div></a>
      </div>
    </div>
  </section>

${ctaBand(root, "Want this on<br>your sensors?", "Tell us your sensor, your targets and your limits. We will tell you how close this design is to what you need.")}
</main>

${footer(root)}`;
  fs.writeFileSync(path.join(ROOT, "systems", `${s.slug}.html`), html);
});

// ------------------------------------------------------------------ capabilities page
const LAYERS = [
  { k: "Application", h: "Analytics and output", ids: ["tracking-and-analytics", "video-streaming", "sensor-simulation"] },
  { k: "AI", h: "Models on the AI engine", ids: ["ai-on-the-npu-and-dpu", "model-training"] },
  { k: "Software", h: "Linux, drivers and host", ids: ["embedded-linux", "cpu-and-gpu-optimisation", "pcie-and-host-software"] },
  { k: "Hardware", h: "Programmable logic", ids: ["fpga-platform-design", "custom-pl-accelerators", "runtime-reconfiguration"] },
  { k: "Sensors", h: "Video and sensor I/O", ids: ["high-speed-video-io"] },
];
const byId = Object.fromEntries(BENTO.map((b) => [b.id, b]));
for (const l of LAYERS) for (const id of l.ids) if (!byId[id]) throw new Error(`Unknown capability ${id}`);
if (LAYERS.flatMap((l) => l.ids).length !== BENTO.length) throw new Error("Every capability must sit in one layer");

const FEATS = `        <div class="feat reveal"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="11" width="30" height="21" rx="4"/><circle cx="20" cy="21.5" r="6"/><path d="M14 11l2.5-4h7L26 11"/></svg><h3>Your sensors</h3><p>HDMI 2.1, automotive GMSL2, MIPI CSI-2 camera modules, USB cameras and lidar, all shown working. Output on DisplayPort, HDMI or a network stream.</p></div>
        <div class="feat reveal" style="--d:.08s"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13"/><circle cx="20" cy="20" r="6.5"/><path d="M20 3v7M20 30v7M3 20h7M30 20h7"/></svg><h3>Your targets</h3><p>Models trained on your own object classes, as with our YOLOv8 for aerial and defence targets, then compiled for the AMD AI engine.</p></div>
        <div class="feat reveal" style="--d:.16s"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="9" width="30" height="22" rx="4"/><path d="M5 15h30M12 9l-3 6M20 9l-3 6M28 9l-3 6"/><path d="M17 20.5v6l5-3z"/></svg><h3>Your test scenes</h3><p>Simulated camera footage, like our drone-camera simulation, to develop and demonstrate before field recordings exist.</p></div>
        <div class="feat reveal"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 28a14 14 0 1 1 28 0"/><path d="M20 28l7-9"/><circle cx="20" cy="28" r="2"/></svg><h3>Your speed</h3><p>Real-time pipelines that keep up with the sensor, processing video at the rate it arrives with AI capacity to spare.</p></div>
        <div class="feat reveal" style="--d:.08s"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="11" width="18" height="18" rx="3"/><rect x="16" y="16" width="8" height="8" rx="1"/><path d="M15 5v6M20 5v6M25 5v6M15 29v6M20 29v6M25 29v6M5 15h6M5 20h6M5 25h6M29 15h6M29 20h6M29 25h6"/></svg><h3>Your hardware</h3><p>Custom FPGA logic next to the AI engine, PCIe cards with safe field updates, and Linux drivers for new sensors.</p></div>
        <div class="feat reveal" style="--d:.16s"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M22 4L9 23h10l-2 13 14-20H21z"/></svg><h3>Your power budget</h3><p>From compact Kria boards drawing a few watts up to Versal AI Edge with 304 AI Engines.</p></div>`;

{
  const root = "";
  const letters = SYSTEMS.map((s) => L(s.id));
  const inSys = (b) => `<div class="in-sys"><span class="l">Shown in</span>${letters.map((l) => b.s.includes(l)
    ? `<a class="on" href="systems/${sysByLetter(l).slug}.html" title="${esc(sysByLetter(l).title)}">${l}</a>`
    : `<b aria-hidden="true">${l}</b>`).join("")}</div>`;
  const html = `${head({ title: "Capabilities · Tiremo Vision", desc: "Every layer of an edge vision AI system on AMD adaptive SoCs, designed in house: programmable logic, embedded Linux, AI models and applications.", root })}
<body class="page-sub" data-tint="g">
<a class="skip" href="#stack">Skip to content</a>
${gnav(root, "Capabilities")}
${lnav("Capabilities", [["The stack", "stack"], ["All capabilities", "all"], ["By system", "by-system"], ["For your application", "for-you"]], root)}

<main id="top">
  <div class="sys-hero" data-tint="g">
    <div class="wrap">
      <a class="crumb rv" href="index.html">‹ Tiremo Vision</a>
      <p class="eyebrow rv">Capabilities</p>
      <h1 class="display rv">Every layer of the stack.<br><span class="grad">In house.</span></h1>
      <p class="sub rv">From the camera input in the programmable logic to the tracker on the screen, our team designs each layer. Each capability on this page is working in at least one of our systems.</p>
      <div class="chips rv"><span>${BENTO.length} capabilities</span><span>${SYSTEMS.length} working systems</span><span>3 AMD device families</span></div>
    </div>
  </div>

  <!-- STACK -->
  <section id="stack" class="dark-sec">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">The stack</p>
      <h2 class="headline">From the sensor<br>to the application.</h2>
      <p class="sub">Five layers, one team. Select a capability to see what it covers.</p>
    </div>
    <div class="wide">
      <div class="stack">
${LAYERS.map((l, k) => `        <div class="layer reveal" style="--d:${(k * 0.09).toFixed(2)}s;--o:${(1 - k * 0.15).toFixed(2)}"><div><div class="lk">${esc(l.k)}</div><h3>${esc(l.h)}</h3></div><div class="tags">${l.ids.map((id) => `<a href="#${id}">${esc(byId[id].t)}</a>`).join("")}</div></div>`).join("\n")}
      </div>
    </div>
  </section>

  <!-- ALL CAPABILITIES -->
  <section id="all">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">All capabilities</p>
      <h2 class="headline">Proven on<br>real hardware.</h2>
      <p class="sub">Each card shows the systems it is used in. Where we reuse an AMD design unchanged, we say so on the system page.</p>
    </div>
    <div class="wide">
      <div class="bento">
${BENTO.map((b, k) => `        <div class="bx reveal ${b.span || ""}" id="${b.id}" style="--d:${((k % 3) * 0.08).toFixed(2)}s">
          <h3>${esc(b.t)}</h3>
          ${b.big ? `<div class="big grad">${esc(b.big)}</div><p style="margin-bottom:12px">${esc(b.bigL)}</p>` : ""}
          <p>${esc(b.d)}</p>
          ${inSys(b)}
        </div>`).join("\n")}
      </div>
    </div>
  </section>

  <!-- BY SYSTEM -->
  <section id="by-system" class="alt">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">By system</p>
      <h2 class="headline">Which system<br>shows what.</h2>
    </div>
    <div class="wide">
      <div class="matrix-wrap reveal">
        <table class="matrix in-view">
          <thead><tr><th scope="col">Capability</th>${SYSTEMS.map((s) => `<th scope="col"><a href="systems/${s.slug}.html">${esc(s.title)}</a></th>`).join("")}</tr></thead>
          <tbody>
${BENTO.map((b, r) => `            <tr><td><a href="#${b.id}">${esc(b.t)}</a></td>${letters.map((l, c) => b.s.includes(l) ? `<td><span class="dot" style="--d:${(r * 0.04 + c * 0.03).toFixed(2)}s" aria-hidden="true"></span><span class="vh">Yes</span></td>` : `<td><span class="vh">No</span></td>`).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- FOR YOU -->
  <section id="for-you">
    <div class="sec-title reveal wrap">
      <p class="eyebrow">For your application</p>
      <h2 class="headline">Built around<br>your problem.</h2>
      <p class="sub">Each system is a proven starting point. We adapt it to your sensors, your targets and your limits.</p>
    </div>
    <div class="wrap">
      <div class="feats">
${FEATS}
      </div>
    </div>
  </section>

${ctaBand(root, "Tell us what you<br>need to see.", "Tell us which sensor you use, how fast you need results and what power you have. We will tell you which design is the closest starting point.")}
</main>

${footer(root)}`;
  fs.writeFileSync(path.join(ROOT, "capabilities.html"), html);
}

console.log(`Wrote ${SYSTEMS.length} system pages and capabilities.html`);
