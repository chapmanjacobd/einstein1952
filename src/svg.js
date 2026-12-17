/* ==========================================================================
   ARTWORK — all original inline SVG. Ink, halftone, rust, teal.
   ========================================================================== */
const INK = "#17140f";

const ICONS = {
  heart: '<path d="M12 20.4C9.4 18.6 3 14.1 3 8.8 3 6 5.1 4 7.7 4c1.8 0 3.3.9 4.3 2.4C13 4.9 14.5 4 16.3 4 18.9 4 21 6 21 8.8c0 5.3-6.4 9.8-9 11.6Z"/><path d="M6.4 11.7h2.7l1.3-2.5 2.1 4.7 1.4-2.2h3.6"/>',
  state: '<path d="M12 21V6.5M8.5 21h7M5 21h14M12 10.5c-1.3-2.1-3.3-3.3-5.5-3.3M12 10.5c1.3-2.1 3.3-3.3 5.5-3.3M12 14.2c-1.3-2.1-3.3-3.3-5.5-3.3M12 14.2c1.3-2.1 3.3-3.3 5.5-3.3"/><circle cx="6.3" cy="5.9" r="1.1" fill="currentColor"/><circle cx="17.7" cy="5.9" r="1.1" fill="currentColor"/><circle cx="6.3" cy="9.6" r="1.1" fill="currentColor"/><circle cx="17.7" cy="9.6" r="1.1" fill="currentColor"/><circle cx="12" cy="4.4" r="1.2" fill="currentColor"/>',
  peace: '<path d="M3.2 14.2c2.5-4.6 6.7-6 10-3.8l4.9-3.7-1.2 5 4.4 1.1-5.4 1.4c-1.2 3.3-4.4 5.7-8.3 4.9-1.7-.3-3.2-2-4.4-4.9Z"/><path d="M9.2 16.8c.4 1.6.2 3-.8 4.2M11.3 11.2c1.2-.2 2.5.3 3.4 1.2"/><path d="M14.7 5.7 16.5 3l.4 2.4L19.3 5"/>',
  wonder: '<circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/>',
  book: '<path d="M12 6.2C10 4.7 7.4 4.3 3.5 4.7v13.6c3.9-.4 6.5 0 8.5 1.5 2-1.5 4.6-1.9 8.5-1.5V4.7c-3.9-.4-6.5 0-8.5 1.5Z"/><path d="M12 6.2v13.6"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="16.5" cy="16" r="2.6"/>',
  volume: '<path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  close: '<path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>',
  bell: '<path d="M5 17.5h14l-1.6-2.3V10a5.4 5.4 0 0 0-10.8 0v5.2L5 17.5Z"/><path d="M9.7 20a2.5 2.5 0 0 0 4.6 0M12 3v1.6"/>',
  trefoil: '<path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" fill="currentColor" stroke="none"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" fill="currentColor" stroke="none" transform="rotate(120 12 12)"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" fill="currentColor" stroke="none" transform="rotate(240 12 12)"/><circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="1.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor"/>',
  arrow: '<path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5"/>',
  info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 10.5V17M12 7.2v.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  table: '<path d="M3.5 10.5h17M5.5 10.5v8.5M18.5 10.5v8.5M8 6v4M16 6v4M12 4.5c-1.5 1.6-1.5 3.5 0 4.5 1.5-1 1.5-2.9 0-4.5Z"/>',
  children: '<circle cx="8.5" cy="8" r="3"/><path d="M3.5 20c0-4.2 1.8-7 5-7s5 2.8 5 7"/><circle cx="17" cy="11" r="2.3"/><path d="M14.5 20c.1-2.8 1-4.7 2.5-4.7s2.4 1.9 2.5 4.7"/>',
  solidarity: '<circle cx="8.5" cy="12" r="5.2"/><circle cx="15.5" cy="12" r="5.2"/><path d="M8.2 15.5c1 1.5 2.5 2.3 3.8 2.3s2.8-.8 3.8-2.3"/>',
  gate: '<path d="M4 21V9.5C4 5.9 7.6 3 12 3s8 2.9 8 6.5V21"/><path d="M8 21v-6.5c0-3.2 1.8-5.2 4-5.2s4 2 4 5.2V21M2.5 21h19M12 12v3"/>',
  tree: '<path d="M12 21v-6M8.5 21h7"/><path d="M12 3c-2.8 0-4.7 2.1-4.4 4.5C5.2 8.2 4 10.2 4.5 12.4 5 14.5 7 15.8 9 15.3 9.5 16.6 10.7 17.3 12 17.3s2.5-.7 3-2c2 .5 4-.8 4.5-2.9.5-2.2-.7-4.2-3.1-4.9C16.7 5.1 14.8 3 12 3Z"/><circle cx="9" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.8" cy="12.4" r="1" fill="currentColor" stroke="none"/>',
  pot: '<path d="M4 10h16v5.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10ZM2.5 10h19M8.5 7c-1-1.4 1-2.2 0-3.7M12.5 7c-1-1.4 1-2.2 0-3.7M16.5 7c-1-1.4 1-2.2 0-3.7"/>',
  cradle: '<path d="M4 13h16M5.5 13c0 4 2.5 6.5 6.5 6.5s6.5-2.5 6.5-6.5M3 20.5c2 0 2-2 4.5-2s2.5 2 4.5 2 2-2 4.5-2 2.5 2 4.5 2M7 13V7c0-2.5 2-4.5 4.5-4.5S16 4.5 16 7v6"/>',
  school: '<path d="M3 21h18M5 21V10h14v11M9 21v-5h6v5M8 10V6l4-3 4 3v4M12 6v4"/>',
  laundry: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><circle cx="12" cy="14" r="4"/><path d="M7 6.5h.2M10 6.5h.2M16 7c-1.5 1.5-1.5 3.5 0 5"/>',
  guard: '<path d="M3 21 12 4l9 17M12 4v17M4.5 14h15M7 9.5h10"/><circle cx="12" cy="3.5" r="1.2" fill="currentColor"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/><circle cx="12" cy="12" r="7.2"/>',
  drop: '<path d="M12 3C9 7.2 5.5 10.8 5.5 14.6a6.5 6.5 0 0 0 13 0C18.5 10.8 15 7.2 12 3Z"/><path d="M9 15.2c.3 1.3 1.2 2.2 2.5 2.5"/>',
  leaf: '<path d="M20 4C11 4 5 8 5 14.5 5 17 6.8 19 9.5 19 16 19 20 12.8 20 4Z"/><path d="M4 21c2.5-5 6-8.5 11-11"/>',
  sail: '<path d="M12 3v14M12 4l7 11h-7M12 6 6 15h6M3.5 18.5c2 0 2.5 1.5 4.5 1.5s2.5-1.5 4.5-1.5 2.5 1.5 4.5 1.5 2-1.2 3.5-1.2"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="1.5"/><path d="M7 8 17 3M7 13h6M7 16.5h4"/><circle cx="17" cy="14.5" r="2.2"/>',
  house: '<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5"/>',
  flask: '<path d="M9 3h6M10 3v6l-5.2 8.6A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.4L14 9V3M7.5 15h9"/>',
  toilet: '<path d="M5 21V8l7-5 7 5v13M3 21h18M9 21v-6h6v6M12 9.2a1.6 1.6 0 1 0 1.6 1.6"/>',
  speaker: '<path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6"/>',
  play: '<path d="M7 4.5 19 12 7 19.5Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M7 4.5v15M17 4.5v15"/>',
  download: '<path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16"/>',
  spark: '<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"/>',
  flag: '<path d="M5 21V4M5 5c4-2.5 7 2.5 14 0v9c-7 2.5-10-2.5-14 0"/>'
};

function icon(name, cls) {
  const p = ICONS[name] || ICONS.spark;
  return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

/* --------------------------- ADVISOR PORTRAITS --------------------------- */
function portraitSVG(key) {
  const base = `<svg class="portrait-svg" viewBox="0 0 100 100" aria-hidden="true">`;
  if (key === "einstein") {
    return base + `
      <rect width="100" height="100" rx="7" fill="#c6532f"/>
      <circle cx="52" cy="45" r="36" fill="#e3a43a" opacity=".55"/>
      <path d="M8 100c2-19 18-28 42-28s40 9 42 28Z" fill="#13262c" stroke="${INK}" stroke-width="2.6"/>
      <path d="M42 72 50 88l8-16 9 28H33Z" fill="#f4ead6" stroke="${INK}" stroke-width="2"/>
      <path d="M49 83h3l3 17h-9Z" fill="#c6532f" stroke="${INK}" stroke-width="1.5"/>
      <circle cx="31" cy="38" r="15" fill="#f5ecd8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="67" cy="37" r="14" fill="#f5ecd8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="49" cy="24" r="14" fill="#f5ecd8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="24" cy="52" r="10" fill="#f5ecd8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="76" cy="52" r="10" fill="#f5ecd8" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="50" cy="53" rx="18" ry="22" fill="#dfb083" stroke="${INK}" stroke-width="2.5"/>
      <path d="M33 41c5-4 9-5 14-5M53 36c6 0 10 2 14 5" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="37" cy="31" r="7.5" fill="#f5ecd8" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="49" cy="28" r="8" fill="#f5ecd8" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="61" cy="31" r="7.5" fill="#f5ecd8" stroke="${INK}" stroke-width="2.2"/>
      <path d="M39 50c2-2 5-2 7 0M54 50c2-2 5-2 7 0" stroke="${INK}" stroke-width="2.7" stroke-linecap="round" fill="none"/>
      <circle cx="42.5" cy="52.5" r="1.8" fill="${INK}"/><circle cx="57.5" cy="52.5" r="1.8" fill="${INK}"/>
      <path d="M50 51c-3 6-3 9 1 10" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M38 64c3-4 8-5 12-2 4-3 9-2 12 2-4 4-8 3-12 1-4 2-8 3-12-1Z" fill="#f5ecd8" stroke="${INK}" stroke-width="2.1"/>
      <path d="M46 72c2.5 2 5.5 2 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M19 20c4-4 10-5 14-2M65 15c4-2 9-1 13 3M78 27c3 1 5 4 5 7" fill="none" stroke="#f5ecd8" stroke-width="2.4" stroke-linecap="round"/>
    ` + `</svg>`;
  }
  if (key === "ben") {
    return base + `
      <rect width="100" height="100" rx="7" fill="#2d5a87"/>
      <circle cx="50" cy="48" r="38" fill="#3f78a8" opacity=".55"/>
      <path d="M8 100c3-17 17-27 42-27s39 10 42 27Z" fill="#1c2a31" stroke="${INK}" stroke-width="2.6"/>
      <path d="M41 73 50 90l9-17 8 27H33Z" fill="#f4ead6" stroke="${INK}" stroke-width="2"/>
      <path d="M48 85h4l2 15h-8Z" fill="#8d2b21" stroke="${INK}" stroke-width="1.5"/>
      <ellipse cx="50" cy="47" rx="21" ry="25" fill="#d9a67c" stroke="${INK}" stroke-width="2.6"/>
      <path d="M29 39c1-17 9-25 21-25s20 8 21 25c-8-11-14-13-21-13s-13 2-21 13Z" fill="#e9dcc2" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="28" cy="50" r="8" fill="#e9dcc2" stroke="${INK}" stroke-width="2.3"/>
      <circle cx="72" cy="50" r="8" fill="#e9dcc2" stroke="${INK}" stroke-width="2.3"/>
      <path d="M35 43c4-3 9-3 12 0M53 43c3-3 8-3 12 0" stroke="#f2ead8" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <path d="M37 49h9M54 49h9" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="42" cy="51.5" r="1.7" fill="${INK}"/><circle cx="57.5" cy="51.5" r="1.7" fill="${INK}"/>
      <path d="M50 51c-2.5 6-3 9 1 10" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M41 66c5-2.6 13-2.6 18 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M39 72c3.5 1.5 7 1.5 11 0s7.5-1.5 11 0" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ` + `</svg>`;
  }
  if (key === "golda") {
    return base + `
      <rect width="100" height="100" rx="7" fill="#b73225"/>
      <circle cx="48" cy="46" r="37" fill="#d85b45" opacity=".55"/>
      <path d="M6 100c3-18 18-28 44-28s41 10 44 28Z" fill="#26292d" stroke="${INK}" stroke-width="2.6"/>
      <path d="M39 73c4 6 18 6 22 0l3 9H36Z" fill="#f4ead6" stroke="${INK}" stroke-width="2"/>
      <circle cx="40" cy="82" r="1.8" fill="#f4ead6"/><circle cx="47" cy="85" r="1.8" fill="#f4ead6"/><circle cx="55" cy="85" r="1.8" fill="#f4ead6"/><circle cx="62" cy="82" r="1.8" fill="#f4ead6"/>
      <circle cx="67" cy="24" r="14" fill="#241a17" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="50" cy="46" rx="25" ry="29" fill="#241a17" stroke="${INK}" stroke-width="2.5"/>
      <ellipse cx="50" cy="52" rx="18" ry="22" fill="#e2b38a" stroke="${INK}" stroke-width="2.5"/>
      <path d="M30 39c5-13 13-17 22-17s16 5 20 16c-7-5-14-6-21-6s-15 2-21 7Z" fill="#241a17" stroke="${INK}" stroke-width="2.3"/>
      <path d="M36 44c3-2 7-2 10 0M54 44c3-2 7-2 10 0" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M38 50h8M54 50h8" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="42.5" cy="52" r="1.7" fill="${INK}"/><circle cx="57.5" cy="52" r="1.7" fill="${INK}"/>
      <path d="M50 52c-2 5-3 8 1 9" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M43 66c4-2 10-2 14 0-4 4-10 4-14 0Z" fill="#a52c22" stroke="${INK}" stroke-width="1.5"/>
    ` + `</svg>`;
  }
  if (key === "dayan") {
    return base + `
      <rect width="100" height="100" rx="7" fill="#1e6b70"/>
      <circle cx="50" cy="45" r="37" fill="#3a9694" opacity=".5"/>
      <path d="M6 100c3-18 18-27 44-27s41 9 44 27Z" fill="#3f4b3c" stroke="${INK}" stroke-width="2.6"/>
      <path d="M39 74 50 91l11-17 6 26H33Z" fill="#4c5a46" stroke="${INK}" stroke-width="2"/>
      <path d="M44 77h12M47 84h6" stroke="#d7c9a4" stroke-width="1.6"/>
      <rect x="42" y="68" width="16" height="9" fill="#233127" stroke="${INK}" stroke-width="1.8"/>
      <ellipse cx="50" cy="46" rx="20" ry="25" fill="#c99168" stroke="${INK}" stroke-width="2.6"/>
      <path d="M30 40c0-16 8-25 20-25s20 9 20 25c-5-8-12-11-20-11s-15 3-20 11Z" fill="#1d1a18" stroke="${INK}" stroke-width="2.4"/>
      <path d="M35 43c3-2 8-2 11 0M55 43c3-2 7-2 10 0" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <circle cx="58.5" cy="51" r="1.8" fill="${INK}"/>
      <path d="M38 45l13 7M35 45l14 7" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="42.5" cy="52" rx="7" ry="5.5" fill="#141210" stroke="${INK}" stroke-width="1.8"/>
      <path d="M50 50c-2 5-3 8 1 9" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M42 65c5-2 12-2 16 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    ` + `</svg>`;
  }
  // helen
  return base + `
    <rect width="100" height="100" rx="7" fill="#b98513"/>
    <circle cx="50" cy="44" r="37" fill="#e0b24a" opacity=".55"/>
    <path d="M6 100c3-18 18-28 44-28s41 10 44 28Z" fill="#253235" stroke="${INK}" stroke-width="2.6"/>
    <path d="M37 74c5 6 21 6 26 0l4 10H33Z" fill="#f4ead6" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="50" cy="45" rx="27" ry="29" fill="#2b201b" stroke="${INK}" stroke-width="2.5"/>
    <ellipse cx="50" cy="52" rx="17" ry="21" fill="#e4b791" stroke="${INK}" stroke-width="2.5"/>
    <path d="M32 40c4-11 11-16 18-16s15 5 18 16c-6-4-12-6-18-6s-12 2-18 6Z" fill="#2b201b" stroke="${INK}" stroke-width="2.3"/>
    <path d="M28 50c3 14 2 21 7 27M72 50c-3 14-2 21-7 27" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="52" r="6.5" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="58" cy="52" r="6.5" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M48.5 52h3" stroke="${INK}" stroke-width="2"/>
    <circle cx="42" cy="52.5" r="1.5" fill="${INK}"/><circle cx="58" cy="52.5" r="1.5" fill="${INK}"/>
    <path d="M50 53c-2 4-2 7 1 8" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M43 66c4-2 10-2 14 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M35 39c3-2 7-2 10 0M55 39c3-2 7-2 10 0" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  ` + `</svg>`;
}

function absentMindedAlbertSVG() {
  return `
    <svg class="albert-svg" viewBox="0 0 72 56" role="img" aria-label="Albert Einstein sticking out his tongue">
      <rect width="72" height="56" rx="4" fill="#c6532f"/>
      <circle cx="36" cy="27" r="23" fill="#e3a43a" opacity=".55"/>
      <path d="M8 56c2-10 12-15 28-15s26 5 28 15Z" fill="#13262c" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="36" cy="28" rx="16" ry="19" fill="#dfb083" stroke="${INK}" stroke-width="2"/>
      <circle cx="23" cy="17" r="8" fill="#f5ecd8" stroke="${INK}" stroke-width="2"/>
      <circle cx="36" cy="12" r="9" fill="#f5ecd8" stroke="${INK}" stroke-width="2"/>
      <circle cx="49" cy="17" r="8" fill="#f5ecd8" stroke="${INK}" stroke-width="2"/>
      <circle cx="15" cy="27" r="6" fill="#f5ecd8" stroke="${INK}" stroke-width="2"/>
      <circle cx="57" cy="27" r="6" fill="#f5ecd8" stroke="${INK}" stroke-width="2"/>
      <path d="M25 25c2-2 4-2 6 0M41 25c2-2 4-2 6 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="29" cy="27" r="1.5" fill="${INK}"/><circle cx="44" cy="27" r="1.5" fill="${INK}"/>
      <path d="M36 27c-2 4-2 6 1 7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M28 37c4-4 12-4 16 0-3 3-5 4-8 4s-5-1-8-4Z" fill="#f5ecd8" stroke="${INK}" stroke-width="1.8"/>
      <path d="M34 39c1 6 3 8 5 0" fill="#d85b70" stroke="${INK}" stroke-width="1.4"/>
      <path d="M12 10c4-4 8-4 12-2M48 8c4-2 8-1 11 2" fill="none" stroke="#f5ecd8" stroke-width="2.3" stroke-linecap="round"/>
      <text x="64" y="12" text-anchor="end" font-family="Arial Narrow, Arial, sans-serif" font-size="12" font-weight="900" fill="${INK}">?!</text>
    </svg>`;
}

/* ------------------------------ TITLE POSTER ----------------------------- */
const EINSTEIN_POSTER = `
<svg class="poster-svg" viewBox="0 0 600 640" role="img" aria-label="Ink-and-halftone poster portrait of Albert Einstein, 1952">
  <defs>
    <pattern id="ep-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.6" cy="2.6" r="2" fill="${INK}"/></pattern>
    <pattern id="ep-dots-cream" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.6" cy="2.6" r="1.8" fill="#f4ead6"/></pattern>
    <clipPath id="ep-sun"><circle cx="300" cy="282" r="226"/></clipPath>
  </defs>
  <rect x="0" y="0" width="600" height="640" fill="#ecdab8"/>
  <rect x="11" y="11" width="578" height="618" fill="none" stroke="${INK}" stroke-width="6"/>
  <rect x="23" y="23" width="554" height="594" fill="none" stroke="${INK}" stroke-width="2"/>
  <g clip-path="url(#ep-sun)">
    <circle cx="300" cy="282" r="226" fill="#c6532f"/>
    <circle cx="300" cy="282" r="226" fill="url(#ep-dots)" opacity=".28"/>
    <path d="M70 120 540 470" stroke="#e3a43a" stroke-width="34" opacity=".5"/>
    <circle cx="242" cy="245" r="160" fill="#1e6b70" opacity=".5"/>
  </g>
  <circle cx="300" cy="282" r="226" fill="none" stroke="${INK}" stroke-width="0"/>
  <circle cx="300" cy="282" r="250" fill="none" stroke="#1e6b70" stroke-width="10" stroke-dasharray="150 500" transform="rotate(-42 300 282)"/>
  <circle cx="300" cy="282" r="270" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="2 10"/>
  <ellipse cx="300" cy="286" rx="288" ry="102" fill="none" stroke="${INK}" stroke-width="4" transform="rotate(-22 300 286)"/>
  <ellipse cx="300" cy="264" rx="276" ry="92" fill="none" stroke="${INK}" stroke-width="3.5" transform="rotate(24 300 264)"/>
  <ellipse cx="300" cy="310" rx="240" ry="84" fill="none" stroke="${INK}" stroke-width="3" transform="rotate(68 300 310)"/>
  <g fill="#e3a43a" stroke="${INK}" stroke-width="4">
    <circle cx="72" cy="148" r="15"/><circle cx="530" cy="376" r="12"/><circle cx="143" cy="512" r="11"/><circle cx="502" cy="116" r="9"/>
  </g>
  <g fill="none" stroke="${INK}" stroke-width="3">
    <path d="M72 133v-10M72 163v10M57 148h-10M87 148h10"/>
    <path d="M530 364v-9M530 388v9M518 376h-9M542 376h9"/>
  </g>
  <text x="540" y="66" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="27" fill="${INK}">E = mc²</text>
  <text x="38" y="78" font-family="'Courier New', monospace" font-weight="700" font-size="13" letter-spacing="2" fill="${INK}">ALT. HIST. 1952</text>
  <text x="38" y="98" font-family="'Courier New', monospace" font-size="11" letter-spacing="1.5" fill="${INK}">JERUSALEM · PRINTED IN A HURRY</text>
  <text x="560" y="606" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="22" fill="${INK}">G = 8πT</text>
  <text x="40" y="604" font-family="'Courier New', monospace" font-weight="700" font-size="12" letter-spacing="2" fill="${INK}">THE PRESIDENT'S OWN PORTRAIT</text>

  <!-- neck and shoulders -->
  <path d="M263 432 337 432 343 488 257 488Z" fill="#d9a87e" stroke="${INK}" stroke-width="6"/>
  <path d="M262 448c24 20 52 20 76 0v18c-22 16-54 16-76 0Z" fill="#bf8a61" opacity=".7"/>
  <path d="M68 640c8-97 83-142 164-164l31-8 37 37 37-37 31 8c81 22 156 67 164 164Z" fill="#142a32" stroke="${INK}" stroke-width="7"/>
  <path d="M232 468 300 499 263 566 210 504Z" fill="#1f3b44" stroke="${INK}" stroke-width="6"/>
  <path d="M368 468 300 499 337 566 390 504Z" fill="#1f3b44" stroke="${INK}" stroke-width="6"/>
  <path d="M263 468 300 499 337 468 356 520 300 579 244 520Z" fill="#f4ead6" stroke="${INK}" stroke-width="6"/>
  <path d="M288 502h24l8 16-20 13-20-13Z" fill="#8b2a20" stroke="${INK}" stroke-width="5"/>
  <path d="M295 530 300 504l5 26 12 56-17 24-17-24Z" fill="#c6532f" stroke="${INK}" stroke-width="5"/>
  <path d="M68 640c12-65 54-106 112-132" fill="none" stroke="#e3a43a" stroke-width="4" opacity=".55"/>
  <!-- wild hair, back -->
  <g fill="#f5ecd8" stroke="${INK}" stroke-width="7">
    <circle cx="208" cy="206" r="56"/><circle cx="244" cy="150" r="58"/><circle cx="305" cy="126" r="64"/><circle cx="368" cy="150" r="58"/><circle cx="402" cy="208" r="54"/>
    <circle cx="396" cy="272" r="42"/><circle cx="202" cy="270" r="40"/><circle cx="176" cy="226" r="32"/><circle cx="426" cy="228" r="30"/>
  </g>
  <!-- face -->
  <ellipse cx="196" cy="290" rx="17" ry="27" fill="#d6a074" stroke="${INK}" stroke-width="6"/>
  <ellipse cx="404" cy="290" rx="17" ry="27" fill="#d6a074" stroke="${INK}" stroke-width="6"/>
  <path d="M210 244c0-61 41-94 90-94s90 33 90 94c2 82-39 158-90 188-51-30-92-106-90-188Z" fill="#dfb083" stroke="${INK}" stroke-width="7"/>
  <path d="M306 158c49 3 84 34 84 92 0 76-37 145-90 180 37-39 61-96 61-154 0-46-19-92-55-118Z" fill="#c89468"/>
  <path d="M306 170c42 6 72 36 72 86 0 68-31 128-78 162 31-37 51-88 51-139 0-41-16-82-45-109Z" fill="url(#ep-dots)" opacity=".22"/>
  <!-- hair, front tufts -->
  <g fill="#f5ecd8" stroke="${INK}" stroke-width="7">
    <circle cx="228" cy="190" r="32"/><circle cx="270" cy="160" r="38"/><circle cx="320" cy="152" r="38"/><circle cx="362" cy="178" r="34"/><circle cx="388" cy="222" r="24"/><circle cx="214" cy="228" r="22"/>
  </g>
  <g fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round">
    <path d="M172 198c-17-12-27-10-34 2M430 190c16-14 28-13 36-2M180 260c-13 4-19 14-18 28M424 256c14 6 20 17 18 31"/>
    <path d="M228 170c8-10 18-12 28-6M298 146c10-6 20-4 27 4M350 162c10 0 17 5 21 13"/>
  </g>
  <!-- features -->
  <path d="M233 268c16-13 38-13 54 0M313 268c16-13 38-13 54 0" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M240 288c10-6 22-6 30 0M330 288c8-6 20-6 30 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="256" cy="295" rx="6" ry="7.5" fill="${INK}"/><ellipse cx="344" cy="295" rx="6" ry="7.5" fill="${INK}"/>
  <circle cx="258" cy="292" r="2.2" fill="#f5ecd8"/><circle cx="346" cy="292" r="2.2" fill="#f5ecd8"/>
  <path d="M240 314c7 8 15 10 24 8M360 314c-7 8-15 10-24 8" fill="none" stroke="${INK}" stroke-width="3" opacity=".45" stroke-linecap="round"/>
  <path d="M299 288c-3 25-12 43 1 51 8 5 17-2 15-11" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M238 334c8 7 16 8 23 4M362 334c-8 7-16 8-23 4" fill="none" stroke="${INK}" stroke-width="3.5" opacity=".45" stroke-linecap="round"/>
  <path d="M300 350c-27-12-57-8-82 9 17 23 55 26 82 11Z" fill="#f5ecd8" stroke="${INK}" stroke-width="6"/>
  <path d="M300 350c27-12 57-8 82 9-17 23-55 26-82 11Z" fill="#f5ecd8" stroke="${INK}" stroke-width="6"/>
  <path d="M288 378c8 8 18 8 26 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M287 406c9 6 19 6 28-1" fill="none" stroke="${INK}" stroke-width="4" opacity=".5" stroke-linecap="round"/>
  <!-- lapel pin: tiny trefoil, because it is 1952 and the trefoil exists -->
  <g transform="translate(226 540) scale(1.15)" fill="#e3a43a">
    <path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" transform="rotate(120 12 12)"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" transform="rotate(240 12 12)"/><circle cx="12" cy="12" r="2.3"/>
  </g>
  <circle cx="226" cy="553" r="23" fill="none" stroke="#e3a43a" stroke-width="2.5" opacity=".65"/>
</svg>`;

/* --------------------------- KIBBUTZ PANORAMA ---------------------------- */
const KB_PALETTES = [
  { sky0: "#06161f", sky1: "#12424e", sky2: "#db7f3a", sun: "#f2b24c", hillFar: "#12353d", hillNear: "#0e2b31", water: "#14444f", ripple: "#3d7c85", ground: "#3c2b21", field: "#4a3224", field2: "#2f3025", building: "#21454b", building2: "#2b4d49", roof: "#152f36", window: "#f2b34a", tree: "#16433c", tree2: "#1d5546", tank: "#d47a36", cloud: "#e7c38d", stars: .8, beam: 0, labGlow: .55 },
  { sky0: "#0c2d3c", sky1: "#2b6a77", sky2: "#eab061", sun: "#f6cd72", hillFar: "#1a4852", hillNear: "#123840", water: "#1d5c6a", ripple: "#6fb4b8", ground: "#42322a", field: "#523c2a", field2: "#343a2b", building: "#244a50", building2: "#2d5350", roof: "#18343b", window: "#f4ba54", tree: "#1c4d43", tree2: "#28604e", tank: "#d9823d", cloud: "#f1d6a8", stars: .35, beam: 0, labGlow: .25 },
  { sky0: "#0b1725", sky1: "#343f53", sky2: "#c85b3b", sun: "#e36a3b", hillFar: "#1d2e3b", hillNear: "#15242e", water: "#1b3b4a", ripple: "#5a7f8c", ground: "#352a25", field: "#43302a", field2: "#2b2d28", building: "#213c46", building2: "#294542", roof: "#14282f", window: "#f0a23e", tree: "#173835", tree2: "#214b42", tank: "#c26733", cloud: "#c79a7d", stars: .6, beam: .16, labGlow: .5 },
  { sky0: "#04121b", sky1: "#0d2d3b", sky2: "#8f4e2d", sun: "#e8d5a8", hillFar: "#102a35", hillNear: "#0b2029", water: "#123742", ripple: "#3f6f7a", ground: "#322722", field: "#3e2d25", field2: "#252b26", building: "#1d3a41", building2: "#25443f", roof: "#10252b", window: "#f5b84d", tree: "#143b35", tree2: "#1c4c40", tank: "#bf6a33", cloud: "#847e86", stars: 1, beam: 0, labGlow: .9 },
  { sky0: "#12202f", sky1: "#53465c", sky2: "#e39a5a", sun: "#f0b76a", hillFar: "#263b4b", hillNear: "#1c303b", water: "#244b5c", ripple: "#73a3af", ground: "#3f2e27", field: "#4c372b", field2: "#34362e", building: "#25454b", building2: "#2e514c", roof: "#19333a", window: "#f4b24c", tree: "#1e463e", tree2: "#2a5a4c", tank: "#d17b3c", cloud: "#e8b99a", stars: .5, beam: 0, labGlow: .45 },
  { sky0: "#081722", sky1: "#244457", sky2: "#d4a05d", sun: "#f0d9ac", hillFar: "#163541", hillNear: "#102b35", water: "#194654", ripple: "#5f9aa5", ground: "#382c28", field: "#46352b", field2: "#2d312b", building: "#21414a", building2: "#2b4c49", roof: "#142e35", window: "#f3b34c", tree: "#1a433b", tree2: "#255548", tank: "#ca7437", cloud: "#c5b6a8", stars: .75, beam: .08, labGlow: .6 },
  { sky0: "#05141e", sky1: "#193747", sky2: "#8a6752", sun: "#e7c189", hillFar: "#132e3a", hillNear: "#0d232d", water: "#153b48", ripple: "#4e7e8b", ground: "#332826", field: "#40302a", field2: "#282d2a", building: "#1d3a43", building2: "#274743", roof: "#10262e", window: "#f1aa42", tree: "#163b36", tree2: "#204b41", tank: "#bd6a35", cloud: "#9d9998", stars: .9, beam: .2, labGlow: .35 }
];

function trefoilPath(cx, cy, scale, color, rot) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale}) rotate(${rot || 0})" fill="${color}">
    <path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" transform="rotate(120 12 12)"/><path d="M12 12 12.8 2.8A9.4 9.4 0 0 1 20.1 7.1Z" transform="rotate(240 12 12)"/><circle cx="12" cy="12" r="2.3"/>
  </g>`;
}

function kibbutzPanorama(scene, showOuthouse) {
  const idx = Math.max(0, Math.min(KB_PALETTES.length - 1, (scene.visitNo || 1) - 1));
  const p = KB_PALETTES[idx];
  const stars = [];
  for (let i = 0; i < 34; i++) {
    const x = (i * 137 + 43) % 980 + 10, y = (i * 59 + 17) % 190 + 8, r = 1 + (i % 3) * 0.55;
    stars.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="#f5ecd8" opacity="${(0.35 + ((i * 7) % 6) / 10) * p.stars}"/>`);
  }
  const beam = p.beam > 0 ? `<polygon points="850,300 430,-10 640,-10" fill="#f5d78a" opacity="${p.beam}"/><polygon points="850,300 700,-10 790,-10" fill="#f5d78a" opacity="${p.beam * 0.6}"/>` : "";
  const sun = p.stars > 0.7
    ? `<circle cx="748" cy="198" r="80" fill="none" stroke="${p.sun}" stroke-width="2.5" stroke-dasharray="3 10" opacity=".6"/><circle cx="748" cy="198" r="66" fill="none" stroke="${p.sun}" stroke-width="2" opacity=".4"/><circle cx="748" cy="198" r="52" fill="${p.sun}" stroke="${INK}" stroke-width="5"/>`
    : `<circle cx="748" cy="196" r="84" fill="none" stroke="${p.sun}" stroke-width="2.5" stroke-dasharray="3 10" opacity=".6"/><circle cx="748" cy="196" r="62" fill="${p.sun}" stroke="${INK}" stroke-width="5"/>`;
  const starsHtml = stars.join("");
  const smoke = `<g fill="none" stroke="${p.cloud}" stroke-width="5" stroke-linecap="round" opacity=".5"><path d="M428 228c-14-10-2-20-14-30-8-8 2-15-5-23"/><path d="M438 218c-12-12 4-20-8-31"/></g>`;
  const flags = `<g stroke="${INK}" stroke-width="2.5"><path d="M625 289 742 270" fill="none"/><path d="m646 286 0 16 12-18Z" fill="#e3a43a"/><path d="m672 282 0 16 12-18Z" fill="#c6532f"/><path d="m698 278 0 16 12-18Z" fill="#f4ead6"/><path d="m722 274 0 16 12-18Z" fill="#3a9694"/></g>`;
  return `
<svg class="kb-svg" viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Comic-book illustration of Kibbutz Tel Or at dusk: dining hall, children's house, water tower, orchard, an atomic lab in the old chicken coop, and a small outhouse">
  <defs>
    <linearGradient id="kb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky0}"/><stop offset=".56" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient>
    <linearGradient id="kb-glowwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.window}" stop-opacity=".55"/><stop offset="1" stop-color="${p.window}" stop-opacity="0"/></linearGradient>
    <pattern id="kb-halftone" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.8" cy="2.8" r="1.7" fill="#f4ead6"/></pattern>
    <pattern id="kb-hatch" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M0 11 11 0" stroke="${INK}" stroke-width="2.4"/></pattern>
    <filter id="kb-blur"><feGaussianBlur stdDeviation="7"/></filter>
    <clipPath id="kb-frame"><rect width="1000" height="520"/></clipPath>
  </defs>
  <g clip-path="url(#kb-frame)">
    <rect width="1000" height="420" fill="url(#kb-sky)"/>
    <rect width="1000" height="280" fill="url(#kb-halftone)" opacity=".16"/>
    ${starsHtml}
    ${beam}
    ${sun}
    <g fill="${p.cloud}" stroke="${INK}" stroke-width="4" opacity=".8">
      <path d="M52 104c22-20 55-12 65 2 24-15 56-5 60 13H38c-3-10 3-16 14-15Z"/>
      <path d="M566 96c18-15 44-8 52 3 19-13 45-5 51 11H548c-2-8 5-14 18-14Z"/>
      <path d="M870 226c15-12 36-7 43 2 16-9 34-3 39 8h-97c-1-5 4-10 15-10Z" opacity=".65"/>
    </g>
    <!-- distant hills -->
    <path d="M0 270 80 238 160 254 250 226 330 250 420 236 500 258 610 230 700 252 790 238 900 260 1000 244V340H0Z" fill="${p.hillFar}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0 306 130 292 250 310 380 298 520 316 660 300 810 312 1000 296V356H0Z" fill="${p.hillNear}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0 328 1000 324V382L0 388Z" fill="${p.water}" stroke="${INK}" stroke-width="5"/>
    <g fill="none" stroke="${p.ripple}" stroke-width="3" stroke-linecap="round" opacity=".7">
      <path d="M40 346h88M170 360h56M310 342h110M470 364h72M590 344h96M760 356h88M870 338h64M120 374h62M640 374h52"/>
    </g>
    <!-- ground -->
    <path d="M0 396c120-15 210-4 330 2 140 7 270-10 390-5 120 5 200-9 280-5v132H0Z" fill="${p.ground}" stroke="${INK}" stroke-width="7"/>
    <!-- foreground field stripes -->
    <g stroke="${INK}" stroke-width="4">
      <path d="M0 456c220-22 430 8 1000-20v34c-430 24-680 2-1000 22Z" fill="${p.field}"/>
      <path d="M0 498c280-26 610 12 1000-20v42H0Z" fill="${p.field2}"/>
    </g>
    <g fill="none" stroke="${p.ripple}" stroke-width="2.5" opacity=".35">
      <path d="M40 472c160-12 300-2 430 4M530 488c140-10 290-12 430-20M20 510c260-16 520-2 760-10"/>
    </g>

    <!-- power pole + wires -->
    <g fill="none" stroke="${INK}" stroke-linecap="round">
      <path d="M465 376 466 88" stroke-width="8"/>
      <path d="M438 116h56M444 136h44" stroke-width="6"/>
      <path d="M440 116C280 170 120 168 -10 152" stroke-width="3.2"/>
      <path d="M490 116C680 130 850 122 1010 96" stroke-width="3.2"/>
      <path d="M446 136C300 186 150 194 -10 182" stroke-width="2.8"/>
    </g>
    <g fill="${p.window}" stroke="${INK}" stroke-width="2"><circle cx="440" cy="116" r="4"/><circle cx="490" cy="116" r="4"/><circle cx="446" cy="136" r="3.5"/><circle cx="486" cy="136" r="3.5"/></g>
    <g fill="${INK}"><path d="M370 158c4-5 10-4 12 1-5-1-8 0-12 3ZM384 150c4-5 10-4 12 1-5-1-8 0-12 3ZM680 118c4-5 10-4 12 1-5-1-8 0-12 3Z"/></g>

    <!-- ATOMIC LAB: the old chicken coop -->
    <g>
      <rect x="486" y="302" width="98" height="66" fill="${p.building2}" stroke="${INK}" stroke-width="6"/>
      <path d="M478 304 535 264 592 304Z" fill="${p.roof}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M486 322h98M486 342h98" stroke="${INK}" stroke-width="2" opacity=".35"/>
      <rect x="522" y="318" width="28" height="48" fill="#173137" stroke="${INK}" stroke-width="4"/>
      <rect x="526" y="324" width="20" height="20" fill="#1e4e79" stroke="${INK}" stroke-width="2"/>
      ${trefoilPath(532, 335, 0.65, "#e35a86", 0)}
      <rect x="496" y="318" width="18" height="17" fill="${p.window}" stroke="${INK}" stroke-width="4"/>
      <rect x="494" y="311" width="24" height="31" fill="${p.window}" opacity="${p.labGlow * 0.5}" filter="url(#kb-blur)"/>
      <path d="M584 302 595 252" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="595" cy="250" r="4.5" fill="#e3a43a" stroke="${INK}" stroke-width="2.5"/>
      <path d="M492 300v-12h10v12" fill="${INK}"/>
      <g fill="none" stroke="${p.cloud}" stroke-width="3.5" opacity=".45" stroke-linecap="round"><path d="M499 282c-8-8 3-13-5-21"/></g>
      <circle cx="535" cy="303" r="2.6" fill="#e3a43a" stroke="${INK}" stroke-width="1.5"/>
    </g>

    <!-- DINING HALL -->
    <g>
      <rect x="205" y="300" width="240" height="94" fill="${p.building}" stroke="${INK}" stroke-width="7"/>
      <path d="M195 302 246 258 444 258 448 302Z" fill="${p.roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <rect x="208" y="330" width="234" height="62" fill="#122a30" stroke="${INK}" stroke-width="4"/>
      <g fill="${p.window}" stroke="${INK}" stroke-width="5">
        <rect x="220" y="322" width="38" height="40"/><rect x="268" y="322" width="38" height="40"/><rect x="316" y="322" width="38" height="40"/><rect x="364" y="322" width="38" height="40"/>
      </g>
      <g stroke="${INK}" stroke-width="3">
        <path d="M239 322v40M287 322v40M335 322v40M383 322v40M220 342h38M268 342h38M316 342h38M364 342h38"/>
      </g>
      <g fill="${p.window}" opacity=".28" filter="url(#kb-blur)"><rect x="212" y="330" width="204" height="46"/></g>
      <rect x="414" y="340" width="26" height="54" fill="#0e2026" stroke="${INK}" stroke-width="5"/>
      <circle cx="434" cy="368" r="2.5" fill="#e3a43a"/>
      <rect x="406" y="300" width="42" height="18" fill="#f4ead6" stroke="${INK}" stroke-width="3"/>
      <text x="427" y="314" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="12" fill="${INK}">אוכל</text>
      <rect x="412" y="246" width="16" height="34" fill="#0d2026" stroke="${INK}" stroke-width="5"/>
      ${smoke}
      <path d="M218 394h214" stroke="${INK}" stroke-width="5"/>
    </g>

    <!-- CHILDREN'S HOUSE -->
    <g>
      <rect x="612" y="332" width="176" height="66" fill="${p.building2}" stroke="${INK}" stroke-width="7"/>
      <path d="M600 334 640 298 760 298 800 334Z" fill="${p.roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <g fill="${p.window}" stroke="${INK}" stroke-width="4.5">
        <rect x="626" y="346" width="30" height="26"/><rect x="670" y="346" width="30" height="26"/><rect x="714" y="346" width="30" height="26"/>
      </g>
      <g stroke="${INK}" stroke-width="2.5"><path d="M641 346v26M685 346v26M729 346v26M626 359h30M670 359h30M714 359h30"/></g>
      <g fill="${p.window}" opacity=".24" filter="url(#kb-blur)"><rect x="620" y="340" width="132" height="36"/></g>
      <rect x="762" y="350" width="20" height="42" fill="#0e2026" stroke="${INK}" stroke-width="4"/>
      <path d="M606 398h186" stroke="${INK}" stroke-width="5"/>
    </g>
    ${flags}

    <!-- WATER TOWER -->
    <g>
      <g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round">
        <path d="M818 386 826 196M886 386 878 196"/>
        <path d="M822 300 882 344M882 300 822 344M820 250 884 296M884 250 820 296"/>
      </g>
      <path d="M820 386h68" stroke="${INK}" stroke-width="7"/>
      <rect x="808" y="126" width="92" height="74" rx="10" fill="${p.tank}" stroke="${INK}" stroke-width="7"/>
      <path d="M808 146h92M808 182h92" stroke="${INK}" stroke-width="3.5" opacity=".65"/>
      <path d="M800 128 854 86 908 128Z" fill="${p.roof}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M824 134c18-4 38-4 56 0" fill="none" stroke="#f7d08a" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <text x="854" y="172" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="900" font-size="23" letter-spacing="2" fill="${INK}">TEL OR</text>
      <path d="M908 210c22 6 26 28 46 28v34" fill="none" stroke="${INK}" stroke-width="6"/>
      <g stroke="${INK}" stroke-width="3.5"><path d="M902 200v-50M894 154h16M894 170h16M894 186h16"/><path d="M898 154v-40M906 154v-40"/></g>
    </g>
    <!-- cypresses -->
    <g fill="${p.tree}" stroke="${INK}" stroke-width="6" stroke-linejoin="round">
      <path d="M188 372c-18-28-9-65 0-100 10 35 19 72 0 100Z"/><path d="M582 360c-16-24-8-58 0-88 9 30 17 64 0 88Z"/><path d="M961 380c-16-24-8-58 0-86 9 29 17 62 0 86Z"/>
    </g>
    <g fill="${INK}"><rect x="186" y="368" width="5" height="24"/><rect x="580" y="356" width="5" height="22"/><rect x="958" y="376" width="5" height="20"/></g>

    <!-- OUTHOUSE (bonus) -->
    ${showOuthouse ? `<g transform="rotate(-2 944 410)">
      <path d="M912 436 918 398 972 388 982 430 978 446 916 448Z" fill="${p.building2}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M906 402 922 384 978 376 986 394 976 400 914 408Z" fill="${p.roof}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="932" y="406" width="26" height="38" fill="#12282e" stroke="${INK}" stroke-width="4"/>
      <circle cx="950" cy="426" r="2.5" fill="#e3a43a"/>
      <g transform="translate(0 0)"><rect x="914" y="401" width="24" height="24" fill="#1e4e79" stroke="${INK}" stroke-width="2.5"/></g>
      ${trefoilPath(926, 413, 0.75, "#e35a86", 0)}
      <path d="M970 386c8-18 26-12 24 4-2 13-15 15-21 6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    </g>` : ""}

    <!-- ORCHARD, foreground -->
    <g>
      <g fill="${p.tree2}" stroke="${INK}" stroke-width="6">
        <path d="M8 404c0-34 26-58 52-50 16-24 51-12 48 16 26 4 30 42 2 52-22 8-42-2-54 10-26 10-48 0-48-28Z"/>
        <path d="M100 440c0-26 20-44 40-38 13-19 41-9 38 13 21 3 24 32 2 40-17 6-32-2-42 8-20 8-38 0-38-23Z"/>
      </g>
      <path d="M52 430v28M136 458v28" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <g fill="${p.window}" stroke="${INK}" stroke-width="2.5">
        <circle cx="30" cy="390" r="6"/><circle cx="62" cy="376" r="6"/><circle cx="92" cy="392" r="6"/><circle cx="44" cy="410" r="6"/><circle cx="114" cy="424" r="5.5"/><circle cx="146" cy="430" r="5.5"/><circle cx="164" cy="444" r="5.5"/><circle cx="128" cy="448" r="5.5"/>
      </g>
      <g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".6">
        <path d="M28 380c8 4 16 4 24 0M80 410c6 4 14 4 20 0M120 418c6 3 12 3 18 0"/>
      </g>
    </g>

    <!-- fish pond -->
    <g>
      <path d="M674 458c40-18 160-22 218 2 18 8 6 26-38 32-58 8-148 6-178-8-18-8-14-20-2-26Z" fill="${p.water}" stroke="${INK}" stroke-width="5"/>
      <g fill="none" stroke="${p.window}" stroke-width="3.5" stroke-linecap="round" opacity=".55"><path d="M706 470h46M780 478h40M742 484h28M820 464h22"/></g>
    </g>

    <!-- tractor -->
    <g>
      <rect x="512" y="424" width="76" height="28" rx="4" fill="${p.tank}" stroke="${INK}" stroke-width="5"/>
      <rect x="546" y="408" width="30" height="22" fill="${p.roof}" stroke="${INK}" stroke-width="5"/>
      <path d="M548 410v-18h20v18M500 436h-16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="518" cy="466" r="20" fill="#0c191e" stroke="${INK}" stroke-width="6"/><circle cx="518" cy="466" r="7" fill="${p.window}" stroke="${INK}" stroke-width="3"/>
      <circle cx="582" cy="460" r="26" fill="#0c191e" stroke="${INK}" stroke-width="6"/><circle cx="582" cy="460" r="9" fill="${p.window}" stroke="${INK}" stroke-width="3"/>
      <path d="M520 424h68" stroke="#f7d08a" stroke-width="3" opacity=".5"/>
    </g>

    <!-- two tiny figures: a member with a hoe and a president with wild hair -->
    <g>
      <ellipse cx="336" cy="414" rx="34" ry="5" fill="#0a161b" opacity=".45"/>
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M340 394v20M340 400l-10 12M340 400l12 12M318 408l36-26"/></g>
      <circle cx="340" cy="386" r="7" fill="#d9a67c" stroke="${INK}" stroke-width="3"/>
      <path d="M328 382h24" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M366 394v20M366 400l-8 12M366 400l9 12"/></g>
      <circle cx="366" cy="386" r="7" fill="#dfb083" stroke="${INK}" stroke-width="3"/>
      <g fill="#f5ecd8" stroke="${INK}" stroke-width="2"><circle cx="359" cy="382" r="4"/><circle cx="366" cy="378" r="4.5"/><circle cx="373" cy="382" r="4"/></g>
      <path d="M366 390c-2 3 2 4 4 1" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    </g>

    <!-- foreground grass tufts -->
    <g fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".8">
      <path d="M30 512c4-12 8-18 14-24M38 512c0-10 3-18 7-24M750 508c4-12 9-18 15-24M760 508c0-8 3-16 7-22M920 506c5-12 10-18 16-24M932 506c0-8 4-16 8-22"/>
    </g>
    <rect width="1000" height="520" fill="none" stroke="${INK}" stroke-width="14"/>
  </g>
</svg>`;
}

/* --------------------------- OUTHOUSE COMIC ART -------------------------- */
const OUTHOUSE_ART = `
<svg class="outhouse-svg" viewBox="0 0 420 250" role="img" aria-label="A purple visitor peeks out of a kibbutz outhouse marked with a radiation trefoil">
  <defs>
    <linearGradient id="tt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07161e"/><stop offset=".7" stop-color="#163e49"/><stop offset="1" stop-color="#b85f32"/></linearGradient>
    <pattern id="tt-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.6" fill="#f4ead6"/></pattern>
    <pattern id="tt-hatch" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 10 0" stroke="#07151a" stroke-width="2"/></pattern>
  </defs>
  <rect width="420" height="250" fill="url(#tt-sky)"/>
  <rect width="420" height="170" fill="url(#tt-dots)" opacity=".18"/>
  <circle cx="340" cy="58" r="34" fill="#f0c66c" stroke="#17140f" stroke-width="5"/>
  <path d="M0 186 100 164 210 178 320 158 420 174V250H0Z" fill="#2a3d3c" stroke="#17140f" stroke-width="5"/>
  <path d="M0 214c120-14 300 12 420-8v44H0Z" fill="#3b2c25" stroke="#17140f" stroke-width="5"/>
  <g transform="rotate(-1.5 242 150)">
    <path d="M176 234 182 140 300 128 318 232Z" fill="#2b4d49" stroke="#17140f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M166 144 190 104 306 92 326 130 306 140 184 152Z" fill="#152f36" stroke="#17140f" stroke-width="7" stroke-linejoin="round"/>
    <path d="M214 158h60v76h-60Z" fill="#07161e" stroke="#17140f" stroke-width="6"/>
    <rect x="188" y="152" width="38" height="38" fill="#1e4e79" stroke="#17140f" stroke-width="4"/>
    ${trefoilPath(207, 171, 1.15, "#e35a86", 0)}
    <g fill="none" stroke="#17140f" stroke-width="4" opacity=".55"><path d="M288 168 300 228M296 156 308 224"/></g>
  </g>
  <!-- the visitor -->
  <g>
    <path d="M262 214c-16-28 8-50 20-72 10-19 2-42-12-44-17-2-24 15-18 27 5 10 19 9 22-3" fill="none" stroke="#17140f" stroke-width="42" stroke-linecap="round"/>
    <path d="M262 214c-16-28 8-50 20-72 10-19 2-42-12-44-17-2-24 15-18 27 5 10 19 9 22-3" fill="none" stroke="#7a3fb5" stroke-width="30" stroke-linecap="round"/>
    <path d="M266 200c-8-22 12-40 22-62 8-16 4-32-8-36" fill="none" stroke="#b47be0" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <g fill="#d9a9f2" stroke="#17140f" stroke-width="2" opacity=".9">
      <circle cx="244" cy="186" r="4"/><circle cx="258" cy="166" r="4"/><circle cx="270" cy="144" r="4"/><circle cx="266" cy="120" r="3.5"/>
    </g>
    <circle cx="272" cy="88" r="15" fill="#f7f1e3" stroke="#17140f" stroke-width="5"/>
    <circle cx="296" cy="96" r="12" fill="#f7f1e3" stroke="#17140f" stroke-width="5"/>
    <circle cx="275" cy="90" r="4" fill="#17140f"/><circle cx="298" cy="98" r="3.5" fill="#17140f"/>
    <path d="M258 116c10 10 26 12 38 2" fill="none" stroke="#17140f" stroke-width="5" stroke-linecap="round"/>
    <path d="M260 128c6 4 14 5 20 2" fill="none" stroke="#17140f" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- comic starburst -->
  <g transform="translate(54 56)">
    <path d="m0-42 10 24 22-20-8 28 30-6-20 22 28 12-30 4 14 26-26-14-4 30-12-28-20 22 6-30-30 6 24-20-22-16 30 2Z" fill="#f4d35e" stroke="#17140f" stroke-width="5" stroke-linejoin="round"/>
    <text x="0" y="-2" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="900" font-size="24" fill="#17140f">?!</text>
    <text x="0" y="14" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="900" font-size="10" letter-spacing="1" fill="#17140f">WRONG EXIT</text>
  </g>
  <rect width="420" height="250" fill="none" stroke="#17140f" stroke-width="12"/>
</svg>`;

/* ------------------------------- RADAR ----------------------------------- */
function radarSVG(stats) {
  const cx = 100, cy = 100, R = 68;
  const axes = [
    { key: "heart", label: "HEART", ang: -90, color: "var(--c-heart)" },
    { key: "state", label: "STATE", ang: 0, color: "var(--c-state)" },
    { key: "peace", label: "PEACE", ang: 90, color: "var(--c-peace)" },
    { key: "wonder", label: "WONDER", ang: 180, color: "var(--c-wonder)" }
  ];
  const pt = (ang, r) => { const a = ang * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const rr = (v) => 12 + (Math.max(0, Math.min(100, v)) / 100) * (R - 12);
  const rings = [25, 50, 75, 100].map(v => `<polygon points="${axes.map(a => pt(a.ang, 12 + (v / 100) * (R - 12)).join(",")).join(" ")}" fill="none" stroke="rgba(244,234,214,.16)" stroke-width="${v === 50 ? 1.4 : 1}" ${v === 50 ? 'stroke-dasharray="3 3"' : ""}/>`).join("");
  const spokes = axes.map(a => { const [x, y] = pt(a.ang, R); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(244,234,214,.18)" stroke-width="1"/>`; }).join("");
  const pts = axes.map(a => pt(a.ang, rr(stats[a.key])));
  const poly = pts.map(p => p.join(",")).join(" ");
  const dots = axes.map((a, i) => `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="4.2" fill="${a.color}" stroke="#0c1a1c" stroke-width="1.8"/>`).join("");
  const labels = axes.map(a => {
    let lx = cx, ly = cy, anchor = "middle";
    if (a.ang === 0) { lx = 199; ly = 104; anchor = "end"; }
    else if (a.ang === 180) { lx = 1; ly = 104; anchor = "start"; }
    else if (a.ang === -90) { ly = 9; }
    else { ly = 202; }
    return `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-family="'Courier New', monospace" font-size="8.5" font-weight="700" letter-spacing=".8" fill="${a.color}">${a.label}</text>`;
  }).join("");
  return `<svg class="radar-svg" viewBox="0 0 200 204" role="img" aria-label="Radar chart of the four dimensions: heart, state, peace and wonder">${rings}${spokes}<polygon points="${poly}" fill="rgba(227,164,58,.28)" stroke="#e3a43a" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

/* ------------------------- TINY OUTHOUSE STINGER ------------------------- */
const OUTHOUSE_STINGER = `
<svg viewBox="0 0 120 90" class="stinger-svg" aria-hidden="true">
  <rect width="120" height="90" fill="#1e4e79"/>
  <g fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"><path d="M72 86c-12-20 8-30 8-48 0-10-10-14-16-6"/></g>
  <g fill="none" stroke="#7a3fb5" stroke-width="5" stroke-linecap="round"><path d="M72 86c-12-20 8-30 8-48 0-10-10-14-16-6"/></g>
  <circle cx="57" cy="34" r="5" fill="#f7f1e3" stroke="${INK}" stroke-width="2.5"/><circle cx="72" cy="30" r="4" fill="#f7f1e3" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="58" cy="34.5" r="1.6" fill="${INK}"/><circle cx="73" cy="30.5" r="1.4" fill="${INK}"/>
  <g transform="translate(94 66)">${trefoilPath(0, 0, 0.8, "#f4d35e", 0)}</g>
  <rect x="4" y="4" width="112" height="82" fill="none" stroke="#f4d35e" stroke-width="4"/>
</svg>`;
