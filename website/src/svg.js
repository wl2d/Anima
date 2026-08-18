/* Bildwelt als Inline-SVG.
   Regel aus der Produktionsvorlage: heller Grund, keine Kulisse,
   nur Petrol und Orange sind Farbe, alles andere neutral.
   Keine Schrift in der Grafik — Beschriftung immer als HTML daneben. */

const C = {
  buehne: "#F1EDE4", buehne2: "#E7E1D4",
  haut: "#E9B58E", hautS: "#D2986F",
  haar: "#2B2724", straehne: "#BDBAB4",
  petrol: "#2E5A54", petrolD: "#234742", petrolL: "#4A7B74",
  creme: "#EFE7D6", dunkel: "#2A2E31",
  orange: "#C25508", orangeL: "#E88B3C",
  neutral: "#D9D5CB", neutralD: "#BFB9AC", weiss: "#FCFAF6",
};

/* --- Kuno, Halbfigur. Ohne aeusseren Rahmen, damit er in Szenen passt. --- */
function figur(x = 0, y = 0, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
  <!-- Beine/Hose angedeutet -->
  <path d="M78 300 q0 60 -4 96 h30 l6 -96z" fill="${C.dunkel}"/>
  <path d="M162 300 q0 60 4 96 h-30 l-6 -96z" fill="${C.dunkel}"/>
  <!-- Torso: cremefarbenes Oberteil -->
  <path d="M120 168 c-30 0 -44 12 -48 34 l-8 78 q26 12 56 12 t56 -12 l-8 -78 c-4 -22 -18 -34 -48 -34z" fill="${C.creme}"/>
  <!-- Knopfleiste -->
  <circle cx="120" cy="196" r="2.6" fill="${C.neutralD}"/>
  <circle cx="120" cy="210" r="2.6" fill="${C.neutralD}"/>
  <!-- Overshirt, offen -->
  <path d="M84 172 c-16 4 -24 14 -27 30 l-11 84 q14 8 30 10 l10 -92z" fill="${C.petrol}"/>
  <path d="M156 172 c16 4 24 14 27 30 l11 84 q-14 8 -30 10 l-10 -92z" fill="${C.petrol}"/>
  <path d="M84 172 l12 6 -8 118 -8 -2z" fill="${C.petrolD}" opacity=".35"/>
  <path d="M156 172 l-12 6 8 118 8 -2z" fill="${C.petrolD}" opacity=".35"/>
  <!-- Aermel -->
  <path d="M57 202 c-10 16 -14 40 -13 62 l4 34 22 -3 -3 -95z" fill="${C.petrol}"/>
  <path d="M183 202 c10 16 14 40 13 62 l-4 34 -22 -3 3 -95z" fill="${C.petrol}"/>
  <!-- Haende -->
  <ellipse cx="55" cy="302" rx="11" ry="13" fill="${C.haut}"/>
  <ellipse cx="185" cy="302" rx="11" ry="13" fill="${C.haut}"/>
  <!-- Smartwatch links -->
  <rect x="47" y="283" width="17" height="9" rx="3" fill="${C.dunkel}"/>
  <!-- Hals -->
  <path d="M106 138 h28 v30 q-14 8 -28 0z" fill="${C.hautS}"/>
  <!-- Kopf -->
  <ellipse cx="120" cy="104" rx="42" ry="47" fill="${C.haut}"/>
  <ellipse cx="78" cy="108" rx="7" ry="10" fill="${C.haut}"/>
  <ellipse cx="162" cy="108" rx="7" ry="10" fill="${C.haut}"/>
  <!-- Bart, kurz -->
  <path d="M84 112 q4 40 36 40 t36 -40 q-6 26 -36 26 t-36 -26z" fill="${C.haar}" opacity=".9"/>
  <path d="M110 126 h20 q-2 8 -10 8 t-10 -8z" fill="${C.hautS}" opacity=".6"/>
  <!-- Haar, zurueckgekaemmt -->
  <path d="M78 96 q2 -46 42 -48 t42 48 q-6 -22 -22 -26 -14 12 -34 10 -20 -2 -28 16z" fill="${C.haar}"/>
  <path d="M120 48 q30 2 40 34 q-10 -18 -26 -22z" fill="${C.straehne}"/>
  <!-- Brille -->
  <g fill="none" stroke="${C.orange}" stroke-width="4">
    <circle cx="102" cy="105" r="16"/>
    <circle cx="140" cy="105" r="16"/>
    <path d="M118 104 h6"/>
    <path d="M86 101 l-8 -3"/>
    <path d="M156 101 l8 -3"/>
  </g>
  <circle cx="102" cy="105" r="3.4" fill="${C.haar}"/>
  <circle cx="140" cy="105" r="3.4" fill="${C.haar}"/>
  <!-- Augenbrauen -->
  <path d="M92 84 q10 -5 20 -1" stroke="${C.haar}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M130 83 q10 -4 20 1" stroke="${C.haar}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</g>`;
}

/* --- Sneaker, nur fuer die Ganzfigur --- */
function schuhe(x = 0, y = 0, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M70 392 q-16 2 -20 10 t8 12 h34 v-22z" fill="${C.orange}"/>
  <path d="M170 392 q16 2 20 10 t-8 12 h-34 v-22z" fill="${C.orange}"/>
  <path d="M50 408 h42 v6 h-42z" fill="${C.weiss}"/>
  <path d="M148 408 h42 v6 h-42z" fill="${C.weiss}"/>
</g>`;
}

const buehneBg = (w, h, r = 26) =>
  `<rect width="${w}" height="${h}" rx="${r}" fill="${C.buehne}"/>`;

/* ---------- Szenen ---------- */

const heldSzene = () => `
<svg viewBox="0 0 520 460" role="img" aria-label="Kuno steht auf heller Buehne, um ihn schweben ein Formular, ein Ausweis und ein Haekchen">
  ${buehneBg(520, 460, 30)}
  <ellipse cx="260" cy="424" rx="120" ry="16" fill="${C.buehne2}"/>
  <!-- schwebendes Formular -->
  <g transform="rotate(-7 120 150)">
    <rect x="58" y="96" width="106" height="132" rx="8" fill="${C.weiss}" stroke="${C.neutral}" stroke-width="2"/>
    <rect x="74" y="118" width="62" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="74" y="136" width="74" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="74" y="154" width="52" height="6" rx="3" fill="${C.orangeL}"/>
    <rect x="74" y="172" width="70" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="74" y="190" width="44" height="6" rx="3" fill="${C.neutral}"/>
  </g>
  <!-- schwebende Ausweiskarte -->
  <g transform="rotate(9 410 176)">
    <rect x="356" y="140" width="110" height="72" rx="9" fill="${C.weiss}" stroke="${C.neutral}" stroke-width="2"/>
    <circle cx="384" cy="176" r="15" fill="${C.buehne2}"/>
    <rect x="408" y="162" width="44" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="408" y="176" width="34" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="408" y="190" width="40" height="6" rx="3" fill="${C.neutral}"/>
  </g>
  <!-- Haekchen -->
  <circle cx="404" cy="300" r="27" fill="${C.orange}"/>
  <path d="M392 300 l9 10 17 -20" stroke="${C.weiss}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${figur(140, 34, 0.9)}
  ${schuhe(140, 34, 0.9)}
</svg>`;

const avatar = () => `
<svg viewBox="0 0 160 160" role="img" aria-label="Kuno, Portrait">
  <circle cx="80" cy="80" r="80" fill="${C.buehne}"/>
  <g transform="translate(-40,10) scale(1)">
    <ellipse cx="120" cy="104" rx="42" ry="47" fill="${C.haut}"/>
    <ellipse cx="78" cy="108" rx="7" ry="10" fill="${C.haut}"/>
    <ellipse cx="162" cy="108" rx="7" ry="10" fill="${C.haut}"/>
    <path d="M84 112 q4 40 36 40 t36 -40 q-6 26 -36 26 t-36 -26z" fill="${C.haar}" opacity=".9"/>
    <path d="M78 96 q2 -46 42 -48 t42 48 q-6 -22 -22 -26 -14 12 -34 10 -20 -2 -28 16z" fill="${C.haar}"/>
    <path d="M120 48 q30 2 40 34 q-10 -18 -26 -22z" fill="${C.straehne}"/>
    <g fill="none" stroke="${C.orange}" stroke-width="4">
      <circle cx="102" cy="105" r="16"/><circle cx="140" cy="105" r="16"/>
      <path d="M118 104 h6"/><path d="M86 101 l-8 -3"/><path d="M156 101 l8 -3"/>
    </g>
    <circle cx="102" cy="105" r="3.4" fill="${C.haar}"/>
    <circle cx="140" cy="105" r="3.4" fill="${C.haar}"/>
    <path d="M92 84 q10 -5 20 -1" stroke="${C.haar}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M130 83 q10 -4 20 1" stroke="${C.haar}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M120 152 c-26 0 -40 10 -46 26 h92 c-6 -16 -20 -26 -46 -26z" fill="${C.petrol}"/>
  </g>
</svg>`;

/* Videoflaeche: Kuno klein, Abspielknopf, kein Text im Bild */
const videoFlaeche = (ratio = "9 / 16") => `
<div class="videoflaeche" style="aspect-ratio:${ratio}">
  <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <ellipse cx="150" cy="286" rx="82" ry="12" fill="${C.buehne2}"/>
    ${figur(30, 8, 0.72)}
  </svg>
  <span class="abspiel" aria-hidden="true">▶</span>
</div>`;

const weiche = () => `
<svg viewBox="0 0 300 190" role="img" aria-label="Zwei Wege, die sich trennen">
  ${buehneBg(300, 190, 18)}
  <path d="M150 158 L86 68" stroke="${C.neutralD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M150 158 L214 68" stroke="${C.orange}" stroke-width="7" stroke-linecap="round"/>
  <path d="M86 68 l-3 -20 18 8z" fill="${C.neutralD}"/>
  <path d="M214 68 l3 -20 -18 8z" fill="${C.orange}"/>
  <circle cx="150" cy="158" r="11" fill="${C.petrol}"/>
</svg>`;

const verteilung = () => `
<svg viewBox="0 0 300 190" role="img" aria-label="Ein Blatt wird zu vier Karten">
  ${buehneBg(300, 190, 18)}
  <rect x="26" y="62" width="56" height="70" rx="6" fill="${C.weiss}" stroke="${C.neutral}" stroke-width="2"/>
  <rect x="36" y="76" width="30" height="5" rx="2.5" fill="${C.neutral}"/>
  <rect x="36" y="88" width="36" height="5" rx="2.5" fill="${C.neutral}"/>
  <rect x="36" y="100" width="24" height="5" rx="2.5" fill="${C.orangeL}"/>
  <path d="M92 97 H132" stroke="${C.neutralD}" stroke-width="3" stroke-dasharray="6 5"/>
  <circle cx="144" cy="97" r="9" fill="${C.orange}"/>
  ${[0, 1, 2, 3].map(i => {
    const y = 34 + i * 34;
    return `<path d="M154 97 Q186 97 202 ${y + 12}" stroke="${C.neutralD}" stroke-width="2.5" fill="none" stroke-dasharray="5 5"/>
    <rect x="208" y="${y}" width="62" height="24" rx="6" fill="${C.weiss}" stroke="${C.neutral}" stroke-width="2"/>
    <circle cx="222" cy="${y + 12}" r="5" fill="${C.petrolL}"/>
    <rect x="234" y="${y + 9}" width="26" height="5" rx="2.5" fill="${C.neutral}"/>`;
  }).join("")}
</svg>`;

const zeitstrahl = () => `
<svg viewBox="0 0 300 190" role="img" aria-label="Zeitstrahl mit vier Markierungen">
  ${buehneBg(300, 190, 18)}
  <path d="M32 118 H268" stroke="${C.neutralD}" stroke-width="4" stroke-linecap="round"/>
  ${[46, 106, 166, 244].map((x, i) => `
    <circle cx="${x}" cy="118" r="${i === 1 ? 12 : 9}" fill="${i === 1 ? C.orange : C.petrolL}"/>
    <rect x="${x - 20}" y="${i % 2 ? 138 : 78}" width="40" height="6" rx="3" fill="${C.neutral}"/>
    <rect x="${x - 14}" y="${i % 2 ? 150 : 90}" width="28" height="6" rx="3" fill="${C.neutral}"/>`).join("")}
</svg>`;

const blaetter = () => `
<svg viewBox="0 0 320 240" role="img" aria-label="Sechs Blaetter faechern sich auf">
  ${buehneBg(320, 240, 20)}
  ${[-14, -8, -2, 4, 10].map((r, i) => `
    <g transform="rotate(${r} 160 210)">
      <rect x="${104 + i * 2}" y="${40 + i * 2}" width="112" height="158" rx="7"
            fill="${C.weiss}" stroke="${C.neutral}" stroke-width="2"/>
    </g>`).join("")}
  <g transform="rotate(16 160 210)">
    <rect x="114" y="48" width="112" height="158" rx="7" fill="${C.weiss}" stroke="${C.neutralD}" stroke-width="2"/>
    <rect x="130" y="68" width="52" height="7" rx="3.5" fill="${C.petrol}"/>
    ${[0, 1, 2, 3, 4].map(i => `
      <rect x="130" y="${92 + i * 20}" width="11" height="11" rx="3" fill="none" stroke="${C.neutralD}" stroke-width="2"/>
      <rect x="149" y="${95 + i * 20}" width="${58 - i * 6}" height="6" rx="3" fill="${C.neutral}"/>`).join("")}
    <circle cx="200" cy="182" r="13" fill="${C.orange}"/>
    <path d="M194 182 l4.5 5 8.5 -10" stroke="${C.weiss}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

const siegel = () => `
<svg viewBox="0 0 120 120" role="img" aria-label="Pruefsiegel">
  <circle cx="60" cy="60" r="56" fill="${C.buehne}"/>
  <circle cx="60" cy="60" r="44" fill="none" stroke="${C.petrol}" stroke-width="3" stroke-dasharray="4 6"/>
  <circle cx="60" cy="60" r="30" fill="${C.petrol}"/>
  <path d="M48 60 l8 9 17 -20" stroke="${C.weiss}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

module.exports = { figur, schuhe, heldSzene, avatar, videoFlaeche, weiche, verteilung, zeitstrahl, blaetter, siegel, C };
