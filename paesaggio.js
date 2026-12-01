// Paesaggio: villaggio di Babbo Natale sopra le caselle e decorazioni sotto.
const NEVE = "#eaf2fb";

function casetta(x, y, w, h, muro, tetto, opz){
  opz = opz || {};
  const cx = x + w/2, t = h*0.7;
  let s = '';
  if (opz.camino) s += `<rect x="${x+w*0.68}" y="${y-t*0.75}" width="${w*0.14}" height="${t*0.6}" fill="#7a3b2e"/>
    <rect x="${x+w*0.66}" y="${y-t*0.8}" width="${w*0.18}" height="5" rx="2" fill="#fff"/>
    <g class="fumo"><circle cx="${x+w*0.75}" cy="${y-t*0.95}" r="4" fill="#fff" opacity=".7"/><circle cx="${x+w*0.79}" cy="${y-t*1.15}" r="5.5" fill="#fff" opacity=".5"/><circle cx="${x+w*0.74}" cy="${y-t*1.4}" r="7" fill="#fff" opacity=".3"/></g>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${muro}"/>`;
  s += `<path d="M${x-6} ${y+2} L${cx} ${y-t} L${x+w+6} ${y+2} Z" fill="${tetto}"/>`;
  s += `<path d="M${x-7} ${y+3} L${cx} ${y-t-1} L${x+w+7} ${y+3} L${x+w+3} ${y+6} Q${x+w*0.75} ${y-t*0.3} ${cx} ${y-t+6} Q${x+w*0.25} ${y-t*0.3} ${x-3} ${y+6} Z" fill="#fff"/>`;
  const fw = Math.max(7, w*0.2);
  s += `<rect class="finestra" x="${x+w*0.14}" y="${y+h*0.22}" width="${fw}" height="${fw}" rx="1.5" fill="#ffd36b"/>`;
  s += `<rect class="finestra" x="${x+w*0.86-fw}" y="${y+h*0.22}" width="${fw}" height="${fw}" rx="1.5" fill="#ffd36b"/>`;
  s += `<rect x="${cx-w*0.1}" y="${y+h*0.5}" width="${w*0.2}" height="${h*0.5}" rx="3" fill="#5a2c22"/>`;
  if (opz.ghirlanda) s += `<circle cx="${cx}" cy="${y+h*0.32}" r="5" fill="none" stroke="#2f6b4f" stroke-width="3"/><circle cx="${cx}" cy="${y+h*0.32+5}" r="1.8" fill="#c8323c"/>`;
  return s;
}
function abete(x, y, s, col){
  col = col || "#2f6b4f";
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-3" y="0" width="6" height="8" fill="#6b3f2a"/>
    <path d="M-20 2 L0 -22 L20 2 Z" fill="${col}"/><path d="M-16 -12 L0 -36 L16 -12 Z" fill="${col}"/><path d="M-11 -26 L0 -48 L11 -26 Z" fill="${col}"/>
    <path d="M-20 2 L-12 -4 L-6 1 L0 -5 L6 1 L12 -4 L20 2 Z" fill="#fff" opacity=".9"/>
    <path d="M-16 -12 L-8 -17 L0 -13 L8 -17 L16 -12 Z" fill="#fff" opacity=".9"/>
    <path d="M0 -55 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0z" fill="#f2c46d"/>
  </g>`;
}
function lucine(x1, y1, x2, y2, n){
  let s = `<path d="M${x1} ${y1} Q${(x1+x2)/2} ${Math.max(y1,y2)+10} ${x2} ${y2}" stroke="#2b2230" stroke-width="1" fill="none"/>`;
  const col = ['#c8323c','#f2c46d','#3a8a65','#5ab4dc'];
  for (let i=1;i<n;i++){ const t=i/n, x=x1+(x2-x1)*t, y=(1-t)*(1-t)*y1+2*(1-t)*t*(Math.max(y1,y2)+10)+t*t*y2;
    s += `<circle class="lucina" style="animation-delay:${(i%4)*0.35}s" cx="${x}" cy="${y+2}" r="2.2" fill="${col[i%4]}"/>`; }
  return s;
}

const VILLAGGIO = `<svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 120 Q60 70 120 105 Q170 60 230 100 Q300 55 400 110 L400 170 L0 170 Z" fill="#a9bfdc" opacity=".55"/>
  <path d="M0 130 Q80 100 160 125 Q250 95 330 122 Q370 112 400 120 L400 170 L0 170 Z" fill="#cddcee"/>
  ${abete(18,140,.75,'#2a5a45')}${abete(380,138,.8,'#2a5a45')}
  ${casetta(36,116,40,28,'#b84a3c','#7b2b2b',{camino:true})}
  ${casetta(300,114,44,30,'#3f7a5c','#25493a',{camino:true,ghirlanda:true})}
  <!-- laboratorio di Babbo Natale -->
  <rect x="150" y="96" width="100" height="48" fill="#c8323c"/>
  <path d="M140 98 L200 52 L260 98 Z" fill="#8a2430"/>
  <path d="M138 99 L200 50 L262 99 L256 103 Q230 74 200 60 Q170 74 144 103 Z" fill="#fff"/>
  <rect x="186" y="112" width="28" height="32" rx="12" fill="#5a2c22"/><circle cx="208" cy="129" r="1.8" fill="#f2c46d"/>
  <rect class="finestra" x="160" y="108" width="16" height="16" rx="2" fill="#ffd36b"/><rect class="finestra" x="224" y="108" width="16" height="16" rx="2" fill="#ffd36b"/>
  <path d="M168 108 v16 M160 116 h16 M232 108 v16 M224 116 h16" stroke="#c8323c" stroke-width="1.5"/>
  <rect x="166" y="80" width="68" height="14" rx="4" fill="#fff7ea" stroke="#f2c46d" stroke-width="1.5"/>
  <text x="200" y="90.5" text-anchor="middle" font-family="Dancing Script, cursive" font-weight="700" font-size="10" fill="#9e1f2a">Laboratorio</text>
  <path d="M200 38 l3 7 7 0 -5.5 4.5 2 7 -6.5 -4 -6.5 4 2 -7 -5.5 -4.5 7 0z" fill="#f2c46d" class="stella"/>
  ${lucine(146,98,200,56,7)}${lucine(200,56,254,98,7)}
  ${abete(120,148,.85)}${abete(282,148,.85)}
  ${casetta(88,128,30,20,'#e2b86b','#7b2b2b')}
  ${casetta(340,130,28,18,'#b84a3c','#5a2c22')}
  <!-- pupazzo di neve -->
  <g transform="translate(268 150)"><circle r="9" fill="#fff"/><circle cy="-13" r="6.5" fill="#fff"/>
    <circle cx="-2" cy="-14.5" r="1" fill="#222"/><circle cx="2" cy="-14.5" r="1" fill="#222"/><path d="M0 -12.5 l5 1.2 -5 1z" fill="#f08a2a"/>
    <rect x="-5" y="-25" width="10" height="7" fill="#2b2230"/><rect x="-7" y="-19" width="14" height="2" fill="#2b2230"/>
    <path d="M-6 -8 h12" stroke="#c8323c" stroke-width="2.5"/></g>
  <!-- slitta con regali -->
  <g transform="translate(60 152)"><path d="M0 0 h26 q6 0 6 -6 v-6 h-26 q-6 0 -6 6z" fill="#c8323c"/><path d="M-4 3 h34 q5 0 5 -5" stroke="#f2c46d" stroke-width="2" fill="none"/>
    <rect x="6" y="-20" width="9" height="9" fill="#3a8a65"/><rect x="15" y="-17" width="8" height="6" fill="#5ab4dc"/><path d="M10.5 -20 v9 M6 -15.5 h9" stroke="#f2c46d" stroke-width="1.5"/></g>
  <path d="M0 150 Q100 138 200 148 Q300 138 400 150 L400 170 L0 170 Z" fill="${NEVE}"/>
</svg>`;

const DECORI = `<svg viewBox="0 0 400 110" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="110" fill="${NEVE}"/>
  ${abete(30,92,.9)}${abete(372,90,1)}${abete(338,96,.6,'#2a5a45')}
  <!-- regali -->
  <g transform="translate(70 96)"><rect x="0" y="-18" width="20" height="18" fill="#c8323c"/><rect x="18" y="-12" width="14" height="12" fill="#3a8a65"/><rect x="-10" y="-10" width="12" height="10" fill="#5ab4dc"/>
    <path d="M10 -18 v18 M0 -9 h20 M25 -12 v12 M-4 -10 v10" stroke="#f2c46d" stroke-width="2"/><path d="M10 -18 q-5 -6 -8 -2 q4 3 8 2 q5 -6 8 -2 q-4 3 -8 2" fill="#f2c46d"/></g>
  <!-- lampione -->
  <g transform="translate(150 96)"><rect x="-1.5" y="-46" width="3" height="46" fill="#2b2230"/><rect x="-6" y="-56" width="12" height="11" rx="2" fill="#2b2230"/>
    <rect class="finestra" x="-4" y="-54" width="8" height="7" fill="#ffd36b"/><circle cy="-50" r="16" fill="#ffd36b" opacity=".15"/>
    <path d="M-1 -38 q-10 4 -8 12" stroke="#c8323c" stroke-width="3" fill="none"/></g>
  <!-- bastoncino di zucchero -->
  <g transform="translate(250 96)"><path d="M0 0 v-30 q0 -10 9 -10 q9 0 9 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M0 0 v-30 q0 -10 9 -10 q9 0 9 9" stroke="#c8323c" stroke-width="6" fill="none" stroke-dasharray="4 5" stroke-linecap="butt"/></g>
  <!-- pupazzo -->
  <g transform="translate(296 92)"><circle r="12" fill="#fff" stroke="#dbe5f1"/><circle cy="-17" r="8.5" fill="#fff" stroke="#dbe5f1"/>
    <circle cx="-3" cy="-19" r="1.2" fill="#222"/><circle cx="3" cy="-19" r="1.2" fill="#222"/><path d="M0 -16.5 l6 1.5 -6 1.2z" fill="#f08a2a"/>
    <path d="M-7 -11 h14" stroke="#3a8a65" stroke-width="3"/><path d="M5 -11 v8" stroke="#3a8a65" stroke-width="3"/>
    <path d="M-7 -27 q7 -8 14 0z" fill="#c8323c"/><circle cy="-31" r="2.5" fill="#fff"/></g>
  <path d="M0 98 Q100 92 200 99 Q300 92 400 98 L400 110 L0 110 Z" fill="#dfe9f5"/>
</svg>`;

// Slitta di Babbo Natale che vola nel cielo
const SLITTA = `<svg viewBox="0 0 160 50" xmlns="http://www.w3.org/2000/svg">
  <g fill="#f2c46d">
    <path d="M8 30 q6 -10 16 -8 l10 2 q4 -6 2 -12 l3 0 q2 5 -1 12 l2 4 -3 0 -2 6 -3 0 1 -6 -10 0 -3 6 -3 0 2 -6 q-6 2 -11 2z"/>
    <path d="M46 28 q6 -10 16 -8 l10 2 q4 -6 2 -12 l3 0 q2 5 -1 12 l2 4 -3 0 -2 6 -3 0 1 -6 -10 0 -3 6 -3 0 2 -6 q-6 2 -11 2z"/>
  </g>
  <path d="M36 22 L50 22 M74 22 L98 26" stroke="#f2c46d" stroke-width="1"/>
  <path d="M96 22 h40 q8 0 8 -10 v-4 h-6 v6 q0 2 -3 2 h-32 q-6 0 -7 6z" fill="#c8323c"/>
  <path d="M92 30 h50 q6 0 8 -6" stroke="#f2c46d" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M100 24 v6 M136 24 v6" stroke="#f2c46d" stroke-width="2"/>
  <circle cx="122" cy="6" r="5" fill="#fff"/><path d="M116 16 q6 -10 12 0z" fill="#c8323c"/><circle cx="124" cy="1" r="2" fill="#fff"/>
  <rect x="104" y="6" width="9" height="10" fill="#3a8a65"/><rect x="128" y="9" width="8" height="7" fill="#5ab4dc"/>
</svg>`;
