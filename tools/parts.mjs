// SVG icon khối + nhân vật khối hộp (nguyên bản, lấy cảm hứng Roblox-style; không dùng tài sản game thật)

const A = 'var(--acc)';

export const ICONS = {
  sword: `<path d="M50 6 L65 24 L58 66 H42 L35 24 Z" fill="currentColor"/><rect x="29" y="63" width="42" height="10" rx="5" fill="${A}"/><rect x="45" y="71" width="10" height="23" rx="4" fill="${A}"/>`,
  dagger: `<path d="M50 12 L62 30 L57 62 H43 L38 30 Z" fill="currentColor"/><rect x="31" y="59" width="38" height="10" rx="5" fill="${A}"/><rect x="45" y="67" width="10" height="21" rx="4" fill="${A}"/>`,
  flame: `<path d="M52 8 C62 24 78 34 74 58 C72 78 58 90 50 90 C40 90 26 80 26 60 C26 46 36 38 38 24 C44 32 46 38 48 44 C52 34 54 20 52 8 Z" fill="currentColor"/><path d="M50 50 C56 58 62 62 60 72 C59 80 54 84 50 84 C44 84 40 79 40 72 C40 65 46 62 48 56 Z" fill="${A}"/>`,
  fist: `<rect x="24" y="36" width="52" height="40" rx="12" fill="currentColor"/><rect x="27" y="16" width="10" height="26" rx="5" fill="currentColor"/><rect x="39" y="11" width="10" height="31" rx="5" fill="currentColor"/><rect x="51" y="13" width="10" height="29" rx="5" fill="currentColor"/><rect x="63" y="19" width="10" height="23" rx="5" fill="currentColor"/><rect x="50" y="50" width="28" height="13" rx="6.5" fill="${A}"/>`,
  crossed: `<g fill="currentColor"><g transform="rotate(45 50 50)"><rect x="45" y="6" width="10" height="64" rx="5"/></g><g transform="rotate(-45 50 50)"><rect x="45" y="6" width="10" height="64" rx="5"/></g></g><g fill="${A}"><g transform="rotate(45 50 50)"><rect x="35" y="65" width="30" height="9" rx="4.5"/><rect x="45" y="71" width="10" height="20" rx="4"/></g><g transform="rotate(-45 50 50)"><rect x="35" y="65" width="30" height="9" rx="4.5"/><rect x="45" y="71" width="10" height="20" rx="4"/></g></g>`,
  trident: `<rect x="46" y="34" width="8" height="60" rx="4" fill="${A}"/><path d="M20 12 H32 V34 C32 46 68 46 68 34 V12 H80 V36 C80 54 60 61 50 61 C40 61 20 54 20 36 Z" fill="currentColor"/><rect x="46" y="6" width="8" height="34" rx="4" fill="currentColor"/>`,
  katana: `<path d="M22 80 C38 52 60 30 86 12 C76 28 62 46 42 72 Z" fill="currentColor"/><g transform="rotate(-41 48 70)"><rect x="35" y="66" width="28" height="8" rx="4" fill="${A}"/></g><g transform="rotate(-41 30 80)"><rect x="25" y="74" width="10" height="24" rx="4" fill="${A}"/></g>`,
  guitar: `<rect x="45" y="6" width="10" height="44" rx="4" fill="${A}"/><rect x="36" y="5" width="28" height="11" rx="4" fill="${A}"/><circle cx="50" cy="64" r="27" fill="currentColor"/><circle cx="50" cy="60" r="10" fill="${A}"/><rect x="44" y="60" width="12" height="19" rx="4" fill="${A}"/>`,
  scythe: `<g transform="rotate(14 50 50)"><rect x="44" y="8" width="9" height="84" rx="4" fill="${A}"/></g><path d="M16 22 C44 4 76 8 90 34 C72 24 48 25 30 38 Z" fill="currentColor"/>`,
  anchor: `<circle cx="50" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="9"/><rect x="45" y="29" width="10" height="60" rx="4" fill="currentColor"/><rect x="27" y="39" width="46" height="9" rx="4.5" fill="${A}"/><path d="M14 56 C16 78 32 90 50 90 C68 90 84 78 86 56 L75 65 C71 76 62 80 50 80 C38 80 29 76 25 65 Z" fill="currentColor"/>`,
  coins: `<ellipse cx="50" cy="78" rx="34" ry="12" fill="${A}"/><ellipse cx="50" cy="64" rx="34" ry="12" fill="currentColor"/><ellipse cx="50" cy="50" rx="34" ry="12" fill="${A}"/><ellipse cx="50" cy="36" rx="34" ry="12" fill="currentColor"/><rect x="46" y="26" width="8" height="20" rx="3" fill="${A}" opacity=".55"/>`,
  raid: `<path d="M20 44 C20 23 35 11 50 11 C65 11 80 23 80 44 L80 60 L67 67 V82 H33 V67 L20 60 Z" fill="currentColor"/><circle cx="38" cy="44" r="8" fill="${A}"/><circle cx="62" cy="44" r="8" fill="${A}"/><rect x="44" y="63" width="12" height="14" rx="3" fill="${A}"/><rect x="46" y="46" width="8" height="14" rx="3" fill="currentColor"/>`,
  fruit: `<circle cx="50" cy="60" r="32" fill="currentColor"/><path d="M28 50 C38 36 62 36 72 50" fill="none" stroke="${A}" stroke-width="7" stroke-linecap="round"/><rect x="46" y="16" width="9" height="18" rx="4" fill="${A}"/><path d="M55 23 C65 12 79 12 84 21 C73 29 61 29 55 23 Z" fill="${A}"/>`,
  bolt: `<path d="M60 5 L22 57 H45 L36 95 L80 39 H55 Z" fill="currentColor"/>`,
  hat: `<path d="M18 62 C24 40 38 30 50 30 C62 30 76 40 82 62 Z" fill="currentColor"/><rect x="45" y="27" width="10" height="10" rx="3" fill="${A}"/><ellipse cx="50" cy="67" rx="43" ry="10" fill="currentColor"/><rect x="22" y="57" width="56" height="9" rx="2" fill="${A}"/>`,
  heart: `<path d="M50 87 C20 65 9 49 9 34 C9 20 21 11 34 11 C42 11 48 16 50 23 C52 16 58 11 66 11 C79 11 91 20 91 34 C91 49 80 65 50 87 Z" fill="currentColor"/>`,
  lever: `<rect x="14" y="72" width="72" height="14" rx="7" fill="${A}"/><g transform="rotate(22 50 70)"><rect x="45" y="22" width="10" height="52" rx="5" fill="currentColor"/></g><circle cx="76" cy="24" r="14" fill="currentColor"/>`,
  gear: `<g fill="currentColor"><rect x="42" y="6" width="16" height="26" rx="5"/><rect x="42" y="68" width="16" height="26" rx="5"/><rect x="6" y="42" width="26" height="16" rx="5"/><rect x="68" y="42" width="26" height="16" rx="5"/><g transform="rotate(45 50 50)"><rect x="42" y="6" width="16" height="26" rx="5"/><rect x="42" y="68" width="16" height="26" rx="5"/><rect x="6" y="42" width="26" height="16" rx="5"/><rect x="68" y="42" width="26" height="16" rx="5"/></g><circle cx="50" cy="50" r="31"/></g><circle cx="50" cy="50" r="12" fill="${A}"/>`,
  fish: `<path d="M8 52 C22 28 54 26 70 52 C54 78 22 76 8 52 Z" fill="currentColor"/><path d="M68 52 L94 28 V76 Z" fill="currentColor"/><circle cx="27" cy="45" r="5.5" fill="${A}"/>`,
  robot: `<rect x="26" y="16" width="6" height="18" rx="3" fill="currentColor"/><circle cx="29" cy="13" r="6.5" fill="${A}"/><rect x="20" y="30" width="60" height="46" rx="12" fill="currentColor"/><circle cx="38" cy="51" r="8" fill="${A}"/><circle cx="62" cy="51" r="8" fill="${A}"/><rect x="38" y="64" width="24" height="5" rx="2.5" fill="${A}"/><rect x="32" y="82" width="36" height="10" rx="4" fill="currentColor"/>`,
  levelup: `<rect x="14" y="64" width="16" height="25" rx="4" fill="currentColor"/><rect x="36" y="50" width="16" height="39" rx="4" fill="currentColor"/><rect x="58" y="34" width="16" height="55" rx="4" fill="currentColor"/><path d="M50 7 L73 23 H60 V35 H40 V23 H27 Z" fill="${A}"/>`,
  crown: `<path d="M12 74 L8 26 L30 44 L50 12 L70 44 L92 26 L88 74 Z" fill="currentColor"/><rect x="13" y="78" width="74" height="11" rx="5.5" fill="${A}"/>`,
  check: `<path d="M16 52 L38 74 L84 26" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
};

export const icon = (name) => `<svg class="ico" viewBox="0 0 100 100" aria-hidden="true">${ICONS[name] || ICONS.sword}</svg>`;

// ---------- Nhân vật khối hộp ----------
export const CHARS = {
  roy: { skin: '#C98B5E', top: '#1FAA4B', bottom: '#2B3350', hair: '#2A1B12', hat: 'cap', hatColor: '#FF7A45', arm: 'down' },
  luna: { skin: '#F0C29B', top: '#FF8FB3', bottom: '#6C56D9', hair: '#5A2E1B', hat: 'bow', hatColor: '#FFD21F', arm: 'wave' },
  kaito: { skin: '#D9A273', top: '#3E9BE0', bottom: '#3A2E4F', hair: '#161616', hat: 'straw', hatColor: '#FFD21F', arm: 'sword' },
  king: { skin: '#8D5A3B', top: '#FF7A45', bottom: '#242A45', hair: '#121212', hat: 'crown', hatColor: '#FFD21F', arm: 'wave' },
};

function hatHtml(hat, color) {
  if (hat === 'crown') return `<div class="ch-hat ch-hat-crown" style="--hc:${color}"></div>`;
  if (hat === 'cap') return `<div class="ch-hat ch-hat-cap" style="--hc:${color}"></div>`;
  if (hat === 'straw') return `<div class="ch-hat ch-hat-straw" style="--hc:${color}"></div>`;
  if (hat === 'bow') return `<div class="ch-hat ch-hat-bow" style="--hc:${color}"></div>`;
  return '';
}

export function character(who) {
  const c = CHARS[who] || CHARS.roy;
  return `<div class="ch" style="--skin:${c.skin};--top:${c.top};--bottom:${c.bottom};--hair:${c.hair}">
  <div class="ch-figure"><div class="ch-bounce">
    <div class="ch-leg ch-leg-l"></div><div class="ch-leg ch-leg-r"></div>
    <div class="ch-arm ch-arm-l"><div class="ch-hand"></div></div>
    <div class="ch-arm ch-arm-r ch-arm-${c.arm}"><div class="ch-hand"></div></div>
    <div class="ch-torso"><div class="ch-zip"></div></div>
    <div class="ch-head">${hatHtml(c.hat, c.hatColor)}<div class="ch-hair"></div><div class="ch-eye ch-eye-l"></div><div class="ch-eye ch-eye-r"></div><div class="ch-mouth"></div></div>
  </div></div>
  <div class="ch-shadow"></div>
</div>`;
}

export function balloon(color, left, top, size = 120, delay = 0) {
  return `<div class="balloon" style="--bc:${color};left:${left}px;top:${top}px;width:${size}px;height:${Math.round(size * 1.24)}px" data-fl="float-${delay}"></div>`;
}
