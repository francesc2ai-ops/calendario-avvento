// Disegni dei personaggi (SVG). Non serve modificarli.
const DISEGNI = {

// ---------- POLLA: torello nero, corna e zoccoli dorati, occhioni ----------
toro: `<svg viewBox="0 -16 120 146" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="60" cy="124" rx="30" ry="4" fill="#000" opacity=".18"/>
  <path d="M38 34 C26 30 22 16 30 6 C32 18 40 24 48 26 Z" fill="#e8c56a" stroke="#b8923a" stroke-width="1.5"/>
  <path d="M82 34 C94 30 98 16 90 6 C88 18 80 24 72 26 Z" fill="#e8c56a" stroke="#b8923a" stroke-width="1.5"/>
  <path d="M34 22 l3 2 M86 22 l-3 2" stroke="#fff6d8" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="60" cy="96" rx="24" ry="22" fill="#23232e"/>
  <ellipse cx="60" cy="102" rx="14" ry="13" fill="#3b3b4a"/>
  <rect x="44" y="108" width="12" height="15" rx="6" fill="#e8c56a" stroke="#b8923a" stroke-width="1.5"/>
  <rect x="64" y="108" width="12" height="15" rx="6" fill="#e8c56a" stroke="#b8923a" stroke-width="1.5"/>
  <ellipse cx="22" cy="48" rx="16" ry="9" transform="rotate(-18 22 48)" fill="#23232e"/>
  <ellipse cx="24" cy="49" rx="10" ry="5" transform="rotate(-18 24 49)" fill="#f2cfe0"/>
  <ellipse cx="98" cy="48" rx="16" ry="9" transform="rotate(18 98 48)" fill="#23232e"/>
  <ellipse cx="96" cy="49" rx="10" ry="5" transform="rotate(18 96 49)" fill="#f2cfe0"/>
  <circle cx="60" cy="54" r="34" fill="#23232e"/>
  <path d="M50 22 q4 -8 8 -2 q3 -8 7 0 q5 -6 6 3" fill="#23232e" stroke="#23232e" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="46" cy="52" r="11" fill="#b9d36a"/><circle cx="46" cy="52" r="9" fill="#14141c"/>
  <circle cx="74" cy="52" r="11" fill="#b9d36a"/><circle cx="74" cy="52" r="9" fill="#14141c"/>
  <circle cx="42" cy="48" r="3.2" fill="#fff"/><circle cx="70" cy="48" r="3.2" fill="#fff"/>
  <circle cx="49" cy="56" r="1.4" fill="#fff" opacity=".7"/><circle cx="77" cy="56" r="1.4" fill="#fff" opacity=".7"/>
  <ellipse cx="60" cy="72" rx="14" ry="12" fill="#efe6d8"/>
  <circle cx="54" cy="70" r="1.8" fill="#6b4a4a"/><circle cx="66" cy="70" r="1.8" fill="#6b4a4a"/>
  <path d="M55 77 q5 4 10 0" stroke="#6b4a4a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <g class="cappello" transform="translate(36,-9) rotate(-8 30 40) scale(.8)"><path d="M8 40 Q20 4 46 6 Q56 8 54 22 Q46 14 38 18 Q44 30 50 40 Z" fill="#c8323c"/><path d="M14 34 Q22 12 40 10" stroke="#e0505a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="4" y="35" width="50" height="12" rx="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/><circle cx="54" cy="22" r="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/></g>
</svg>`,

// ---------- MC CHICKEN: draghetto azzurro, pancia bianca, alette ----------
drago: `<svg viewBox="0 -20 120 150" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="60" cy="124" rx="30" ry="4" fill="#000" opacity=".18"/>
  <path d="M84 68 C104 56 112 70 106 84 C100 80 94 84 92 90 C88 84 84 82 80 84 Z" fill="#7cc3e3" stroke="#4fa3c9" stroke-width="1.5"/>
  <path d="M92 70 l6 12 M100 70 l2 10" stroke="#4fa3c9" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M80 106 Q102 114 108 96 Q114 114 96 120 Q84 122 78 114 Z" fill="#5ab4dc"/>
  <ellipse cx="60" cy="94" rx="26" ry="26" fill="#5ab4dc"/>
  <ellipse cx="60" cy="98" rx="17" ry="19" fill="#fbfbff"/>
  <path d="M60 104 c-6 -5 -9 -9 -6 -12 c2 -2 5 -1 6 1 c1 -2 4 -3 6 -1 c3 3 0 7 -6 12z" fill="#c8323c"/>
  <ellipse cx="34" cy="86" rx="13" ry="7" transform="rotate(-30 34 86)" fill="#5ab4dc"/>
  <ellipse cx="86" cy="88" rx="11" ry="7" transform="rotate(30 86 88)" fill="#5ab4dc"/>
  <ellipse cx="47" cy="118" rx="11" ry="6" fill="#4fa3c9"/>
  <ellipse cx="73" cy="118" rx="11" ry="6" fill="#4fa3c9"/>
  <path d="M44 22 l4 -12 l6 12 M66 22 l6 -12 l4 12" fill="#5ab4dc" stroke="#4fa3c9" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M28 40 l-10 -6 l12 -2 M92 40 l10 -6 l-12 -2" fill="#5ab4dc" stroke="#4fa3c9" stroke-width="1.5" stroke-linejoin="round"/>
  <ellipse cx="60" cy="42" rx="32" ry="24" fill="#5ab4dc"/>
  <ellipse cx="60" cy="56" rx="26" ry="18" fill="#7cc3e3"/>
  <circle cx="48" cy="34" r="4" fill="#1a1a24"/><circle cx="72" cy="34" r="4" fill="#1a1a24"/>
  <circle cx="47" cy="33" r="1.3" fill="#fff"/><circle cx="71" cy="33" r="1.3" fill="#fff"/>
  <path d="M57 52 q3 -3 6 0 q-3 4 -6 0z" fill="#7a4b2a"/>
  <path d="M48 62 q12 8 24 0" stroke="#3d86aa" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="40" cy="58" r="4" fill="#ff9fb4" opacity=".45"/><circle cx="80" cy="58" r="4" fill="#ff9fb4" opacity=".45"/>
  <g class="cappello" transform="translate(34,-14) rotate(-6 30 40) scale(.85)"><path d="M8 40 Q20 4 46 6 Q56 8 54 22 Q46 14 38 18 Q44 30 50 40 Z" fill="#c8323c"/><path d="M14 34 Q22 12 40 10" stroke="#e0505a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="4" y="35" width="50" height="12" rx="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/><circle cx="54" cy="22" r="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/></g>
</svg>`,

// ---------- SHAKE SHACK: squaletto grigio, pancia bianca, occhio ambra ----------
squalo: `<svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="80" cy="94" rx="44" ry="4" fill="#000" opacity=".15"/>
  <path d="M30 50 L6 22 Q4 34 10 50 Q4 66 8 78 Z" fill="#9aa0a8"/>
  <path d="M30 50 L10 50 Q4 66 8 78 Z" fill="#e9ecef"/>
  <path d="M66 32 Q72 6 92 6 Q86 18 88 32 Z" fill="#9aa0a8"/>
  <path d="M28 50 C40 26 90 22 128 38 C146 46 146 58 136 64 C110 78 54 80 28 50 Z" fill="#a9aeb6"/>
  <path d="M30 52 C56 76 108 78 136 64 C140 62 142 58 140 56 C118 64 70 66 30 52 Z" fill="#f4f5f7"/>
  <path d="M60 60 Q66 84 86 86 Q78 72 82 62 Z" fill="#9aa0a8"/>
  <path d="M42 42 Q46 32 52 36 Z" fill="#9aa0a8"/>
  <path d="M88 40 q-2 6 0 12 M94 40 q-2 6 0 12 M100 40 q-2 6 0 12" stroke="#6f757d" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="118" cy="44" r="6" fill="#f0a91f"/><ellipse cx="118" cy="44" rx="2" ry="4.6" fill="#1a1a1a"/>
  <circle cx="116" cy="42" r="1.4" fill="#fff"/>
  <path d="M104 62 Q120 70 138 60 Q122 64 104 62 Z" fill="#e9a3a0"/>
  <path d="M108 63 l3 5 l3 -4 l3 5 l3 -5 l3 5 l3 -5 l3 4 l3 -5" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>
  <circle cx="110" cy="54" r="3.5" fill="#ff9fb4" opacity=".35"/>
  <g class="cappello" transform="translate(98,9) rotate(14 30 40) scale(.6)"><path d="M8 40 Q20 4 46 6 Q56 8 54 22 Q46 14 38 18 Q44 30 50 40 Z" fill="#c8323c"/><path d="M14 34 Q22 12 40 10" stroke="#e0505a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="4" y="35" width="50" height="12" rx="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/><circle cx="54" cy="22" r="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/></g>
</svg>`,

// ---------- POLPETTA: gattina bianca a "pagnotta", macchie marroni e nere ----------
gatto: `<svg viewBox="0 -10 150 120" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="78" cy="104" rx="56" ry="4" fill="#000" opacity=".15"/>
  <path d="M120 44 Q128 22 124 10 Q134 14 132 30 Q130 42 124 50 Z" fill="#d68a3c"/>
  <path d="M30 34 L36 10 L54 26 Z" fill="#c98a48"/>
  <path d="M86 26 L104 10 L106 34 Z" fill="#1f1f24"/>
  <path d="M36 30 L39 17 L48 26 Z" fill="#f2b5c2"/>
  <rect x="14" y="22" width="122" height="78" rx="39" fill="#fdfcf8"/>
  <path d="M100 24 C118 22 134 36 136 54 C124 52 110 44 100 24 Z" fill="#1f1f24"/>
  <ellipse cx="78" cy="98" rx="10" ry="5" fill="#fdfcf8" stroke="#ece6dc" stroke-width="1.5"/>
  <ellipse cx="114" cy="96" rx="10" ry="5" fill="#fdfcf8" stroke="#ece6dc" stroke-width="1.5"/>
  <ellipse cx="70" cy="58" rx="16" ry="18" transform="rotate(-10 70 58)" fill="#c98a48"/>
  <circle cx="68" cy="58" r="8" fill="#1f1f24"/>
  <circle cx="34" cy="56" r="7" fill="#1f1f24"/>
  <circle cx="66" cy="55" r="2.2" fill="#fff"/><circle cx="32" cy="54" r="2" fill="#fff"/>
  <path d="M47 63 q2 3 4 0 q-2 -2 -4 0z" fill="#e88aa0"/>
  <path d="M42 68 q4 5 7 0 q3 5 7 0" stroke="#1f1f24" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M86 64 l14 -3 M86 70 l14 1" stroke="#1f1f24" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="30" cy="72" r="5" fill="#ff9fb4" opacity=".4"/>
  <g class="cappello" transform="translate(36,-8) rotate(-8 30 40) scale(.8)"><path d="M8 40 Q20 4 46 6 Q56 8 54 22 Q46 14 38 18 Q44 30 50 40 Z" fill="#c8323c"/><path d="M14 34 Q22 12 40 10" stroke="#e0505a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="4" y="35" width="50" height="12" rx="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/><circle cx="54" cy="22" r="6" fill="#fff7ea" stroke="#e6dccb" stroke-width="1"/></g>
</svg>`,
};

// Cappellino di Natale da mettere in testa ai personaggi
const CAPPELLO = `<svg viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 40 Q20 4 46 6 Q56 8 54 22 Q46 14 38 18 Q44 30 50 40 Z" fill="#c8323c"/>
  <rect x="4" y="36" width="50" height="12" rx="6" fill="#fff7ea"/>
  <circle cx="54" cy="22" r="6" fill="#fff7ea"/>
</svg>`;
