/* World Drinks Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    glass: h => `<path d="M84 28h52l-4 40q-2 20-22 22-20-2-22-22z" fill="#fff6f3" stroke="#2a1305" stroke-width="3" stroke-linejoin="round"/><path d="M87 48h46l-2 20q-2 16-21 18-19-2-21-18z" fill="#b4233c"/><path d="M110 90v24M92 120h36" stroke="#2a1305" stroke-width="4" stroke-linecap="round"/>`,
    mug: h => `<rect x="76" y="40" width="58" height="80" rx="6" fill="hsl(${h % 30 + 30} 90% 55%)" stroke="#2a1305" stroke-width="3"/><path d="M134 56h12q10 0 10 12v18q0 12-10 12h-12" fill="none" stroke="#2a1305" stroke-width="5"/><path d="M72 42q6-16 22-10 10-12 24-2 18-4 18 12z" fill="#fff6f3" stroke="#2a1305" stroke-width="3"/>`,
    grapes: h => `${[[100, 52], [120, 52], [90, 70], [110, 70], [130, 70], [100, 88], [120, 88], [110, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="hsl(${270 + h % 40} 50% 45%)" stroke="#2a1305" stroke-width="2.5"/>`).join("")}<path d="M110 40q0-14 12-18" stroke="#6b3a1a" stroke-width="4" fill="none"/><path d="M116 32q18-10 28 4-18 8-28-4z" fill="#6fbf73" stroke="#2a1305" stroke-width="2"/>`,
    bottle: h => `<path d="M100 24h20v24q14 8 14 24v48q0 6-6 6H92q-6 0-6-6V72q0-16 14-24z" fill="hsl(${h} 50% 30%)" stroke="#2a1305" stroke-width="3" stroke-linejoin="round"/><rect x="90" y="80" width="40" height="28" rx="3" fill="#fff6f3"/>`,
    tumbler: h => `<path d="M78 46h64l-6 70H84z" fill="#fff6f3" fill-opacity=".85" stroke="#2a1305" stroke-width="3" stroke-linejoin="round"/><path d="M82 76h56l-3 38H85z" fill="hsl(${h % 30 + 25} 85% 50%)"/><rect x="94" y="66" width="18" height="18" rx="3" fill="#e0f2fe" stroke="#2a1305" stroke-width="2" transform="rotate(12 103 75)"/>`,
    cocktail: h => `<path d="M70 36h80l-40 46z" fill="hsl(${h} 75% 60%)" stroke="#2a1305" stroke-width="3" stroke-linejoin="round"/><path d="M110 82v32M92 118h36" stroke="#2a1305" stroke-width="4" stroke-linecap="round"/><circle cx="136" cy="34" r="10" fill="#7cd992" stroke="#2a1305" stroke-width="2.5"/><path d="M124 24l-18 32" stroke="#2a1305" stroke-width="2.5"/>`,
    map: h => `<path d="M58 40l34-10 36 10 34-10v84l-34 10-36-10-34 10z" fill="#e8d9b8" stroke="#2a1305" stroke-width="3" stroke-linejoin="round"/><path d="M92 30v84M128 40v84" stroke="#2a1305" stroke-width="2"/><circle cx="110" cy="70" r="9" fill="#b4233c"/>`,
    barrel: h => `<ellipse cx="110" cy="76" rx="40" ry="46" fill="hsl(${h % 20 + 20} 50% 38%)" stroke="#2a1305" stroke-width="3"/><path d="M72 50h76M70 76h80M72 102h76" stroke="#2a1305" stroke-width="5"/>`
  };
  function pick(k) { return ({ beer: "mug", beerstyle: "mug", brewery: "barrel", wine: "glass", grape: "grapes", region: "map", winery: "barrel", spirit: "tumbler", liqueur: "bottle", cocktail: "cocktail", distillery: "barrel" })[k] || "glass"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fff6f3" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.DrinkArt = { draw, E };
})();