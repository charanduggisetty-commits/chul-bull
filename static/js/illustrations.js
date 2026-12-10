/* ==========================================================================
   CHUL BULL — Original Classic Storybook SVG Illustrations
   ========================================================================== */

window.ChulBullArt = (() => {
  const P = {
    cream: "#F8F1E5",
    sage: "#A9B99A",
    gold: "#B47B42",
    rose: "#D99A91",
    sky: "#8CAFC0",
    brown: "#765D4D",
    ink: "#4A382D",
    white: "#FFFFFF",
  };

  function logoMascot() {
    return `
      <svg viewBox="0 0 80 80" width="46" height="46" aria-hidden="true">
        <!-- Leaf halo behind Pip -->
        <path d="M16 54 C10 38, 18 22, 32 18" fill="none" stroke="${P.sage}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="14" cy="40" rx="5" ry="3" transform="rotate(-35 14 40)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/>
        <path d="M64 54 C70 38, 62 22, 48 18" fill="none" stroke="${P.sage}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="66" cy="40" rx="5" ry="3" transform="rotate(35 66 40)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/>
        <!-- Bear ears -->
        <circle cx="25" cy="24" r="8" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/>
        <circle cx="25" cy="24" r="4.2" fill="${P.rose}"/>
        <circle cx="55" cy="24" r="8" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/>
        <circle cx="55" cy="24" r="4.2" fill="${P.rose}"/>
        <!-- Bear head -->
        <ellipse cx="40" cy="37" rx="19" ry="17" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/>
        <!-- Snout -->
        <ellipse cx="40" cy="42" rx="8.5" ry="6.5" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.8"/>
        <ellipse cx="40" cy="39.5" rx="3" ry="2.1" fill="${P.ink}"/>
        <path d="M37 44 Q40 47 43 44" fill="none" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Friendly eyes & rosy cheeks -->
        <circle cx="33" cy="34" r="2.3" fill="${P.ink}"/>
        <circle cx="47" cy="34" r="2.3" fill="${P.ink}"/>
        <circle cx="29.5" cy="39" r="3" fill="${P.rose}" opacity="0.7"/>
        <circle cx="50.5" cy="39" r="3" fill="${P.rose}" opacity="0.7"/>
        <!-- Sage vest & open storybook -->
        <path d="M22 65 C22 53, 58 53, 58 65 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.2"/>
        <path d="M24 58 L40 62 L56 58 L54 71 L40 68 L26 71 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2"/>
        <line x1="40" y1="62" x2="40" y2="68" stroke="${P.gold}" stroke-width="2"/>
        <!-- Little antique gold star -->
        <path d="M40 7 L41.8 11.2 L46.2 11.6 L42.8 14.4 L43.9 18.8 L40 16.4 L36.1 18.8 L37.2 14.4 L33.8 11.6 L38.2 11.2 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.4"/>
      </svg>`;
  }

  function cornerFlourish() {
    return `
      <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
        <path d="M4 26 L4 8 Q4 4 8 4 L26 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="9" cy="9" r="2.2" fill="currentColor"/>
        <path d="M13 4 Q16 9 12 13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`;
  }

  function headingUnderline() {
    return `
      <svg viewBox="0 0 220 20" width="200" height="18" aria-hidden="true">
        <path d="M10 10 Q60 3 110 10 T210 10" fill="none" stroke="${P.gold}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="110" cy="10" r="3.5" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.5"/>
        <ellipse cx="97" cy="9" rx="4.5" ry="2.3" transform="rotate(-18 97 9)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.2"/>
        <ellipse cx="123" cy="9" rx="4.5" ry="2.3" transform="rotate(18 123 9)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.2"/>
      </svg>`;
  }

  function dividerLeaf() {
    return `
      <svg viewBox="0 0 96 28" width="90" height="26" aria-hidden="true">
        <path d="M8 14 Q32 6 48 14 Q64 22 88 14" fill="none" stroke="${P.brown}" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="32" cy="10" rx="7" ry="3.5" transform="rotate(-22 32 10)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/>
        <ellipse cx="64" cy="18" rx="7" ry="3.5" transform="rotate(-22 64 18)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/>
        <path d="M48 6 L50.2 11 L55.5 11.4 L51.4 14.8 L52.7 20 L48 17.2 L43.3 20 L44.6 14.8 L40.5 11.4 L45.8 11 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.4"/>
      </svg>`;
  }

  function welcomeScene() {
    return `
      <svg viewBox="0 0 460 320" aria-label="Pip the Bear, Hootie the Owl, and Clover the Rabbit in Whispering Woods">
        <!-- Soft sky & rolling hills -->
        <rect x="0" y="0" width="460" height="320" rx="14" fill="${P.sky}" opacity="0.32"/>
        <circle cx="382" cy="64" r="30" fill="${P.cream}" stroke="${P.gold}" stroke-width="2.5"/>
        <circle cx="382" cy="64" r="22" fill="${P.gold}" opacity="0.32"/>
        <!-- Soft clouds -->
        <path d="M52 72 Q65 54 84 62 Q98 48 116 62 Q132 62 132 76 L52 76 Z" fill="${P.white}" stroke="${P.brown}" stroke-width="1.8"/>
        <path d="M236 52 Q246 40 262 46 Q275 36 290 48 Q302 50 302 60 L236 60 Z" fill="${P.white}" stroke="${P.brown}" stroke-width="1.8"/>
        <!-- Hills -->
        <path d="M0 245 Q125 188 265 232 T460 218 L460 320 L0 320 Z" fill="${P.sage}" opacity="0.65" stroke="${P.ink}" stroke-width="2"/>
        <path d="M0 268 Q170 228 330 266 T460 258 L460 320 L0 320 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
        <!-- Oak tree branch on left -->
        <path d="M12 270 L18 112 Q22 92 62 96 L112 104" fill="none" stroke="${P.brown}" stroke-width="16" stroke-linecap="round"/>
        <circle cx="48" cy="78" r="38" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="90" cy="76" r="28" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="22" cy="108" r="24" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
        <!-- Hootie the Owl perched on branch -->
        <ellipse cx="96" cy="126" rx="18" ry="22" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="96" cy="131" rx="11" ry="13" fill="${P.cream}"/>
        <circle cx="89" cy="117" r="6" fill="${P.white}" stroke="${P.gold}" stroke-width="2"/>
        <circle cx="103" cy="117" r="6" fill="${P.white}" stroke="${P.gold}" stroke-width="2"/>
        <circle cx="89" cy="117" r="2.2" fill="${P.ink}"/>
        <circle cx="103" cy="117" r="2.2" fill="${P.ink}"/>
        <polygon points="96,120 93,125 99,125" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.3"/>
        <!-- Clover the Rabbit on right -->
        <ellipse cx="338" cy="196" rx="7" ry="20" transform="rotate(-10 338 196)" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="356" cy="194" rx="7" ry="20" transform="rotate(10 356 194)" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="338" cy="196" rx="3" ry="12" transform="rotate(-10 338 196)" fill="${P.rose}"/>
        <ellipse cx="356" cy="194" rx="3" ry="12" transform="rotate(10 356 194)" fill="${P.rose}"/>
        <ellipse cx="348" cy="242" rx="22" ry="24" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="348" cy="218" r="17" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="342" cy="215" r="2.2" fill="${P.ink}"/>
        <circle cx="354" cy="215" r="2.2" fill="${P.ink}"/>
        <circle cx="348" cy="220" r="2.4" fill="${P.rose}"/>
        <path d="M332 238 Q348 244 364 238 L360 258 L336 258 Z" fill="${P.rose}" opacity="0.85" stroke="${P.ink}" stroke-width="1.8"/>
        <!-- Pip the Bear in center holding open storybook -->
        <circle cx="198" cy="166" r="11" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="242" cy="166" r="11" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="220" cy="228" rx="32" ry="36" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.2"/>
        <ellipse cx="220" cy="184" rx="26" ry="23" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/>
        <ellipse cx="220" cy="191" rx="11" ry="8" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.8"/>
        <ellipse cx="220" cy="188" rx="3.8" ry="2.6" fill="${P.ink}"/>
        <circle cx="211" cy="181" r="2.6" fill="${P.ink}"/>
        <circle cx="229" cy="181" r="2.6" fill="${P.ink}"/>
        <circle cx="205" cy="187" r="3.5" fill="${P.rose}" opacity="0.7"/>
        <circle cx="235" cy="187" r="3.5" fill="${P.rose}" opacity="0.7"/>
        <!-- Open storybook in Pip's paws -->
        <path d="M188 228 L220 236 L252 228 L250 256 L220 264 L190 256 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>
        <line x1="220" y1="236" x2="220" y2="264" stroke="${P.gold}" stroke-width="2"/>
        <!-- Wildflowers & floating stars -->
        <circle cx="132" cy="282" r="6" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.5"/>
        <circle cx="132" cy="282" r="2.2" fill="${P.cream}"/>
        <circle cx="294" cy="286" r="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.5"/>
        <circle cx="294" cy="286" r="2.4" fill="${P.gold}"/>
        <path d="M164 114 L167 120 L173 121 L168 125 L169 131 L164 128 L159 131 L160 125 L155 121 L161 120 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.2"/>
        <path d="M286 124 L288 129 L293 130 L289 133 L290 138 L286 135 L282 138 L283 133 L279 130 L284 129 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.2"/>
      </svg>`;
  }

  function mascotFace(mood = "happy") {
    const mouth =
      mood === "happy"
        ? `<path d="M25 38 Q30 43 35 38" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>`
        : mood === "encourage"
        ? `<path d="M26 39 Q30 41 34 39" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>`
        : `<circle cx="30" cy="40" r="2.2" fill="${P.ink}"/>`;
    return `
      <svg viewBox="0 0 60 60" width="48" height="48" aria-hidden="true">
        <circle cx="17" cy="18" r="6.5" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="43" cy="18" r="6.5" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="30" cy="31" rx="16" ry="15" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="30" cy="36" rx="7.5" ry="5.5" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.6"/>
        <ellipse cx="30" cy="33.5" rx="2.6" ry="1.8" fill="${P.ink}"/>
        ${mouth}
        <circle cx="24" cy="28" r="2.1" fill="${P.ink}"/>
        <circle cx="36" cy="28" r="2.1" fill="${P.ink}"/>
        <circle cx="20" cy="33" r="2.6" fill="${P.rose}" opacity="0.75"/>
        <circle cx="40" cy="33" r="2.6" fill="${P.rose}" opacity="0.75"/>
      </svg>`;
  }

  function storyScene(sceneName) {
    const scenes = {
      meadow: `
        <svg viewBox="0 0 420 280" aria-label="Sunny woodland meadow scene">
          <rect width="420" height="280" rx="12" fill="${P.sky}" opacity="0.3"/>
          <circle cx="340" cy="58" r="28" fill="${P.cream}" stroke="${P.gold}" stroke-width="2.5"/>
          <path d="M0 198 Q120 156 230 192 T420 184 L420 280 L0 280 Z" fill="${P.sage}" opacity="0.65" stroke="${P.ink}" stroke-width="2"/>
          <path d="M0 226 Q170 196 420 222 L420 280 L0 280 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="64" y="128" width="22" height="84" rx="6" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="75" cy="108" r="42" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="48" cy="118" r="24" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="104" cy="118" r="24" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <!-- Pip walking with basket -->
          <ellipse cx="222" cy="198" rx="22" ry="26" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="222" cy="164" r="18" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="208" cy="150" r="6" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="236" cy="150" r="6" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
          <ellipse cx="222" cy="169" rx="7.5" ry="5.5" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.5"/>
          <circle cx="216" cy="161" r="2" fill="${P.ink}"/>
          <circle cx="228" cy="161" r="2" fill="${P.ink}"/>
          <rect x="252" y="198" width="26" height="18" rx="5" fill="${P.cream}" stroke="${P.brown}" stroke-width="2"/>
          <path d="M254 198 Q265 182 276 198" fill="none" stroke="${P.brown}" stroke-width="2"/>
          <circle cx="148" cy="244" r="6" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.5"/>
          <circle cx="312" cy="242" r="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.5"/>
        </svg>`,
      garden: `
        <svg viewBox="0 0 420 280" aria-label="Enchanted garden and golden seeds scene">
          <rect width="420" height="280" rx="12" fill="${P.cream}"/>
          <path d="M40 230 L40 120 Q210 56 380 120 L380 230 Z" fill="${P.sky}" opacity="0.24" stroke="${P.brown}" stroke-width="2.2"/>
          <line x1="210" y1="78" x2="210" y2="230" stroke="${P.brown}" stroke-width="2"/>
          <line x1="120" y1="98" x2="120" y2="230" stroke="${P.brown}" stroke-width="1.5"/>
          <line x1="300" y1="98" x2="300" y2="230" stroke="${P.brown}" stroke-width="1.5"/>
          <rect x="26" y="222" width="368" height="32" rx="8" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <!-- Blooming pots & sprouts -->
          <polygon points="110,222 146,222 140,192 116,192" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M128 192 Q128 158 128 148" stroke="${P.ink}" stroke-width="2.2"/>
          <ellipse cx="116" cy="166" rx="10" ry="5" transform="rotate(-25 116 166)" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.5"/>
          <circle cx="128" cy="144" r="10" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/>
          <polygon points="200,222 238,222 232,190 206,190" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M219 190 L219 138" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="219" cy="132" r="12" fill="${P.cream}" stroke="${P.gold}" stroke-width="2.2"/>
          <circle cx="219" cy="132" r="5" fill="${P.gold}"/>
          <polygon points="286,222 322,222 316,192 292,192" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/>
          <ellipse cx="304" cy="176" rx="10" ry="14" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
        </svg>`,
      treehouse: `
        <svg viewBox="0 0 420 280" aria-label="Cozy woodland treehouse scene">
          <rect width="420" height="280" rx="12" fill="${P.sky}" opacity="0.28"/>
          <rect x="172" y="130" width="76" height="140" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M120 144 L210 78 L300 144 Z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/>
          <rect x="142" y="144" width="136" height="82" rx="10" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="210" cy="182" r="20" fill="${P.gold}" opacity="0.45" stroke="${P.ink}" stroke-width="2"/>
          <line x1="210" y1="162" x2="210" y2="202" stroke="${P.ink}" stroke-width="1.6"/>
          <line x1="190" y1="182" x2="230" y2="182" stroke="${P.ink}" stroke-width="1.6"/>
          <circle cx="118" cy="112" r="34" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="304" cy="112" r="34" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
        </svg>`,
      lantern: `
        <svg viewBox="0 0 420 280" aria-label="Warm lantern light scene">
          <rect width="420" height="280" rx="12" fill="${P.cream}"/>
          <circle cx="210" cy="142" r="88" fill="${P.gold}" opacity="0.22"/>
          <circle cx="210" cy="142" r="56" fill="${P.gold}" opacity="0.25"/>
          <path d="M180 68 Q210 42 240 68" fill="none" stroke="${P.ink}" stroke-width="3"/>
          <rect x="172" y="84" width="76" height="106" rx="14" fill="${P.paper || '#FFFDF8'}" stroke="${P.ink}" stroke-width="2.5"/>
          <rect x="164" y="74" width="92" height="14" rx="7" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="164" y="188" width="92" height="14" rx="7" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M210 112 C222 128 222 152 210 156 C198 152 198 128 210 112 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.8"/>
          <path d="M98 106 L101 112 L107 113 L102 117 L103 123 L98 120 L93 123 L94 117 L89 113 L95 112 Z" fill="${P.gold}"/>
          <path d="M318 98 L321 104 L327 105 L322 109 L323 115 L318 112 L313 115 L314 109 L309 105 L315 104 Z" fill="${P.gold}"/>
        </svg>`,
      stars: `
        <svg viewBox="0 0 420 280" aria-label="Starry twilight sky scene">
          <rect width="420" height="280" rx="12" fill="${P.sky}" opacity="0.45"/>
          <path d="M0 220 Q120 182 260 218 T420 202 L420 280 L0 280 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <path d="M316 44 A32 32 0 1 0 356 88 A24 24 0 1 1 316 44 Z" fill="${P.cream}" stroke="${P.gold}" stroke-width="2.2"/>
          <!-- Constellation dot-to-dot -->
          <polyline points="86,104 126,74 178,94 214,62 252,102" fill="none" stroke="${P.white}" stroke-width="2" stroke-dasharray="5 5"/>
          <circle cx="86" cy="104" r="5" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.4"/>
          <circle cx="126" cy="74" r="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.4"/>
          <circle cx="178" cy="94" r="5" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.4"/>
          <circle cx="214" cy="62" r="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.4"/>
          <circle cx="252" cy="102" r="5" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.4"/>
          <!-- Hootie silhouette -->
          <ellipse cx="144" cy="198" rx="18" ry="22" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="137" cy="190" r="5" fill="${P.cream}" stroke="${P.gold}" stroke-width="1.6"/>
          <circle cx="151" cy="190" r="5" fill="${P.cream}" stroke="${P.gold}" stroke-width="1.6"/>
        </svg>`,
      river: `
        <svg viewBox="0 0 420 280" aria-label="Willow Creek river and boat scene">
          <rect width="420" height="280" rx="12" fill="${P.cream}"/>
          <path d="M0 154 Q110 132 210 156 T420 146 L420 280 L0 280 Z" fill="${P.sky}" opacity="0.55" stroke="${P.ink}" stroke-width="2"/>
          <path d="M0 154 Q140 124 280 150 T420 146 L420 120 Q280 96 140 122 L0 128 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <!-- Paper & bark boat -->
          <polygon points="154,196 266,196 248,224 172,224" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/>
          <polygon points="210,130 210,192 252,192" fill="${P.white}" stroke="${P.ink}" stroke-width="2"/>
          <polygon points="204,142 204,192 170,192" fill="${P.rose}" opacity="0.7" stroke="${P.ink}" stroke-width="2"/>
          <path d="M90 244 Q140 234 190 244" fill="none" stroke="${P.white}" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M250 246 Q300 236 350 246" fill="none" stroke="${P.white}" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
      library: `
        <svg viewBox="0 0 420 280" aria-label="Classic storybook library shelf scene">
          <rect width="420" height="280" rx="12" fill="${P.cream}"/>
          <rect x="44" y="34" width="332" height="212" rx="12" fill="${P.white}" stroke="${P.brown}" stroke-width="2.5"/>
          <line x1="44" y1="126" x2="376" y2="126" stroke="${P.brown}" stroke-width="6"/>
          <line x1="44" y1="204" x2="376" y2="204" stroke="${P.brown}" stroke-width="6"/>
          <rect x="68" y="54" width="26" height="68" rx="4" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="98" y="62" width="24" height="60" rx="4" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="126" y="48" width="28" height="74" rx="4" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="158" y="66" width="24" height="56" rx="4" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="276" y="56" width="26" height="66" rx="4" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="306" y="48" width="28" height="74" rx="4" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/>
          <!-- Open book on table -->
          <path d="M140 162 L210 174 L280 162 L276 198 L210 202 L144 198 Z" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/>
          <line x1="210" y1="174" x2="210" y2="202" stroke="${P.gold}" stroke-width="2"/>
        </svg>`,
      mountain: `
        <svg viewBox="0 0 420 280" aria-label="Starlight Ridge mountain expedition scene">
          <rect width="420" height="280" rx="12" fill="${P.sky}" opacity="0.34"/>
          <polygon points="30,242 156,82 276,242" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.2"/>
          <polygon points="186,242 296,68 402,242" fill="${P.brown}" opacity="0.55" stroke="${P.ink}" stroke-width="2.2"/>
          <polygon points="262,122 296,68 330,122 310,114 296,126 282,114" fill="${P.white}" stroke="${P.ink}" stroke-width="1.8"/>
          <path d="M0 232 Q180 208 420 232 L420 280 L0 280 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="84" cy="70" r="24" fill="${P.cream}" stroke="${P.gold}" stroke-width="2"/>
        </svg>`,
    };
    return scenes[sceneName] || scenes.meadow;
  }

  function iconBadge(name = "star") {
    const map = {
      bear: logoMascot(),
      owl: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><ellipse cx="32" cy="34" rx="18" ry="20" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><ellipse cx="32" cy="39" rx="11" ry="12" fill="${P.cream}"/><circle cx="25" cy="26" r="6" fill="${P.white}" stroke="${P.gold}" stroke-width="2"/><circle cx="39" cy="26" r="6" fill="${P.white}" stroke="${P.gold}" stroke-width="2"/><circle cx="25" cy="26" r="2" fill="${P.ink}"/><circle cx="39" cy="26" r="2" fill="${P.ink}"/><polygon points="32,29 29,34 35,34" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.5"/></svg>`,
      book: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M10 18 L32 24 L54 18 L52 48 L32 52 L12 48 Z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/><line x1="32" y1="24" x2="32" y2="52" stroke="${P.gold}" stroke-width="2.2"/><line x1="17" y1="28" x2="27" y2="30" stroke="${P.sage}" stroke-width="2"/><line x1="37" y1="30" x2="47" y2="28" stroke="${P.rose}" stroke-width="2"/></svg>`,
      boat: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><polygon points="12,38 52,38 44,50 20,50" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/><polygon points="32,12 32,36 48,36" fill="${P.white}" stroke="${P.ink}" stroke-width="2"/><path d="M10 54 Q22 50 32 54 T54 54" fill="none" stroke="${P.sky}" stroke-width="2.5"/></svg>`,
      leaf: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M16 48 C16 24, 34 12, 50 14 C50 34, 38 48, 16 48 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.2"/><path d="M14 50 L44 20" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/></svg>`,
      compass: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.2"/><circle cx="32" cy="32" r="15" fill="none" stroke="${P.gold}" stroke-width="1.6"/><polygon points="32,18 37,32 32,29 27,32" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.4"/><polygon points="32,46 37,32 32,35 27,32" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.4"/></svg>`,
      bridge: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M8 44 Q32 16 56 44" fill="none" stroke="${P.brown}" stroke-width="5" stroke-linecap="round"/><line x1="8" y1="30" x2="56" y2="30" stroke="${P.gold}" stroke-width="3"/><line x1="18" y1="30" x2="18" y2="44" stroke="${P.ink}" stroke-width="2"/><line x1="46" y1="30" x2="46" y2="44" stroke="${P.ink}" stroke-width="2"/></svg>`,
      abacus: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.2"/><line x1="14" y1="26" x2="50" y2="26" stroke="${P.brown}" stroke-width="2"/><line x1="14" y1="38" x2="50" y2="38" stroke="${P.brown}" stroke-width="2"/><circle cx="22" cy="26" r="4" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.5"/><circle cx="32" cy="26" r="4" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.5"/><circle cx="40" cy="38" r="4" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.5"/></svg>`,
      flask: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M26 12 H38 M28 12 V24 L16 46 Q14 52 20 52 H44 Q50 52 48 46 L36 24 V12" fill="${P.sky}" opacity="0.45" stroke="${P.ink}" stroke-width="2.2"/><circle cx="30" cy="40" r="3" fill="${P.white}"/><circle cx="36" cy="34" r="2.2" fill="${P.white}"/></svg>`,
      cards: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="12" y="16" width="26" height="34" rx="5" fill="${P.rose}" opacity="0.85" stroke="${P.ink}" stroke-width="2"/><rect x="26" y="12" width="26" height="34" rx="5" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/><path d="M39 22 L41 27 L46 28 L42 31 L43 36 L39 33 L35 36 L36 31 L32 28 L37 27 Z" fill="${P.gold}"/></svg>`,
      earth: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/><path d="M22 20 Q30 22 28 32 Q24 38 18 36 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/><path d="M38 22 Q48 26 44 38 Q38 42 34 32 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="1.4"/></svg>`,
      rainbow: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="${P.rose}" stroke-width="5"/><path d="M16 44 A16 16 0 0 1 48 44" fill="none" stroke="${P.gold}" stroke-width="5"/><path d="M22 44 A10 10 0 0 1 42 44" fill="none" stroke="${P.sky}" stroke-width="5"/></svg>`,
      apples: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="24" cy="36" r="12" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/><circle cx="40" cy="38" r="11" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/><path d="M24 24 Q26 18 30 16" stroke="${P.brown}" stroke-width="2.2" fill="none"/></svg>`,
      acorns: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><ellipse cx="32" cy="37" rx="12" ry="14" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/><path d="M18 28 Q32 16 46 28 Z" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><line x1="32" y1="18" x2="32" y2="12" stroke="${P.ink}" stroke-width="2.5"/></svg>`,
      sprout: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M32 50 V28" stroke="${P.ink}" stroke-width="2.5"/><ellipse cx="22" cy="26" rx="10" ry="6" transform="rotate(-24 22 26)" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/><ellipse cx="42" cy="24" rx="10" ry="6" transform="rotate(24 42 24)" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/></svg>`,
      bee: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><ellipse cx="26" cy="22" rx="7" ry="10" fill="${P.white}" stroke="${P.ink}" stroke-width="1.8"/><ellipse cx="38" cy="22" rx="7" ry="10" fill="${P.white}" stroke="${P.ink}" stroke-width="1.8"/><ellipse cx="32" cy="36" rx="14" ry="10" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/><line x1="28" y1="27" x2="28" y2="45" stroke="${P.ink}" stroke-width="2.5"/><line x1="36" y1="27" x2="36" y2="45" stroke="${P.ink}" stroke-width="2.5"/></svg>`,
      butterfly: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><ellipse cx="21" cy="28" rx="11" ry="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/><ellipse cx="43" cy="28" rx="11" ry="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/><ellipse cx="23" cy="43" rx="8" ry="8" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/><ellipse cx="41" cy="43" rx="8" ry="8" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/><rect x="30" y="20" width="4" height="28" rx="2" fill="${P.ink}"/></svg>`,
      music: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="22" cy="44" r="7" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/><circle cx="44" cy="40" r="7" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/><path d="M29 44 V18 L51 14 V40" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/><line x1="29" y1="24" x2="51" y2="20" stroke="${P.gold}" stroke-width="2.5"/></svg>`,
      elephant: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="20" cy="30" r="10" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/><circle cx="36" cy="32" r="14" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/><path d="M46 34 Q54 36 52 46 Q50 50 45 48" fill="none" stroke="${P.sky}" stroke-width="6" stroke-linecap="round"/><path d="M46 34 Q54 36 52 46 Q50 50 45 48" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/><circle cx="38" cy="28" r="2.2" fill="${P.ink}"/></svg>`,
      ocean: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="10" fill="${P.sky}" opacity="0.45" stroke="${P.ink}" stroke-width="2"/><path d="M12 34 Q22 26 32 34 T52 34" fill="none" stroke="${P.ink}" stroke-width="2.4"/><path d="M12 43 Q22 36 32 43 T52 43" fill="none" stroke="${P.gold}" stroke-width="2.2"/></svg>`,
      pyramid: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><polygon points="32,12 10,48 54,48" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/><line x1="32" y1="12" x2="38" y2="48" stroke="${P.ink}" stroke-width="1.8"/></svg>`,
      water: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M32 12 C44 28, 48 40, 32 50 C16 40, 20 28, 32 12 Z" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/><circle cx="28" cy="36" r="2.5" fill="${P.white}"/></svg>`,
      magnet: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M18 18 V34 A14 14 0 0 0 46 34 V18" fill="none" stroke="${P.rose}" stroke-width="9" stroke-linecap="butt"/><path d="M18 18 V34 A14 14 0 0 0 46 34 V18" fill="none" stroke="${P.ink}" stroke-width="2"/><rect x="13" y="14" width="10" height="8" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.8"/><rect x="41" y="14" width="10" height="8" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.8"/></svg>`,
      pine: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><polygon points="32,10 16,32 48,32" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/><polygon points="32,22 14,44 50,44" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/><rect x="28" y="44" width="8" height="10" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/></svg>`,
      tree: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="27" y="34" width="10" height="18" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><circle cx="32" cy="24" r="15" fill="${P.sage}" stroke="${P.ink}" stroke-width="2"/></svg>`,
      biscuits: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="26" cy="34" r="12" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/><circle cx="40" cy="36" r="11" fill="${P.cream}" stroke="${P.ink}" stroke-width="2"/><circle cx="24" cy="32" r="1.8" fill="${P.ink}"/><circle cx="30" cy="37" r="1.8" fill="${P.ink}"/></svg>`,
      ribbon: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M12 24 Q32 14 52 24 L46 42 Q32 34 18 42 Z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/></svg>`,
      clock: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.2"/><line x1="32" y1="32" x2="32" y2="20" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/><line x1="32" y1="32" x2="42" y2="34" stroke="${P.gold}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
      lantern: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="20" y="18" width="24" height="30" rx="6" fill="${P.gold}" opacity="0.5" stroke="${P.ink}" stroke-width="2"/><rect x="18" y="14" width="28" height="6" rx="3" fill="${P.brown}" stroke="${P.ink}" stroke-width="1.8"/><rect x="18" y="46" width="28" height="6" rx="3" fill="${P.brown}" stroke="${P.ink}" stroke-width="1.8"/><circle cx="32" cy="33" r="5" fill="${P.cream}"/></svg>`,
      car: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M12 36 L18 22 H42 L50 36 H54 V46 H10 V36 Z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/><rect x="21" y="25" width="9" height="9" rx="2" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.5"/><rect x="33" y="25" width="10" height="9" rx="2" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.5"/><circle cx="20" cy="46" r="6" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><circle cx="44" cy="46" r="6" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><circle cx="20" cy="46" r="2.2" fill="${P.cream}"/><circle cx="44" cy="46" r="2.2" fill="${P.cream}"/></svg>`,
      bike: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="18" cy="42" r="10" fill="none" stroke="${P.ink}" stroke-width="2.6"/><circle cx="46" cy="42" r="10" fill="none" stroke="${P.ink}" stroke-width="2.6"/><circle cx="18" cy="42" r="3" fill="${P.gold}"/><circle cx="46" cy="42" r="3" fill="${P.gold}"/><path d="M18 42 L28 28 H40 L46 42 M28 28 L33 42 H18 M38 24 H44" fill="none" stroke="${P.sky}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="25" y1="24" x2="31" y2="24" stroke="${P.rose}" stroke-width="3.2" stroke-linecap="round"/></svg>`,
      toy_train: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><rect x="10" y="26" width="38" height="18" rx="4" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.2"/><rect x="34" y="16" width="14" height="14" rx="3" fill="${P.gold}" stroke="${P.ink}" stroke-width="2"/><rect x="14" y="18" width="6" height="8" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.8"/><circle cx="19" cy="46" r="5" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><circle cx="32" cy="46" r="5" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/><circle cx="44" cy="46" r="5" fill="${P.brown}" stroke="${P.ink}" stroke-width="2"/></svg>`,
      stars: `<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><path d="M26 14 L29 22 L37 23 L31 28 L32 36 L26 32 L20 36 L21 28 L15 23 L23 22 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.8"/><path d="M44 30 L46 35 L51 36 L47 39 L48 44 L44 41 L40 44 L41 39 L37 36 L42 35 Z" fill="${P.sky}" stroke="${P.ink}" stroke-width="1.6"/></svg>`,
      star: `<svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><path d="M32 10 L38.5 23.5 L53.5 25.5 L42.5 36 L45.2 51 L32 43.8 L18.8 51 L21.5 36 L10.5 25.5 L25.5 23.5 Z" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.2"/></svg>`,
    };
    return map[name] || map.star;
  }

  function talkingTomSvg(mood = "happy", isTalking = false) {
    const mouthHtml = isTalking
      ? `<ellipse cx="60" cy="77" rx="8" ry="6.5" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/>
         <ellipse cx="60" cy="79" rx="4.5" ry="3" fill="#FFFFFF"/>`
      : mood === "laugh"
      ? `<path d="M51 74 Q60 85 69 74 Z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/>`
      : `<path d="M53 75 Q60 81 67 75" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>`;

    return `
      <svg viewBox="0 0 120 124" width="120" height="124" aria-label="Talking Tom friendly cartoon cat">
        <!-- Wagging tail -->
        <path d="M84 102 Q108 98 104 78" fill="none" stroke="#8FA3B8" stroke-width="9" stroke-linecap="round"/>
        <path d="M84 102 Q108 98 104 78" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linecap="round"/>
        <!-- Body -->
        <ellipse cx="60" cy="100" rx="28" ry="20" fill="#9BB0C4" stroke="${P.ink}" stroke-width="2.4"/>
        <ellipse cx="60" cy="103" rx="16" ry="13" fill="${P.cream}"/>
        <!-- Bowtie -->
        <polygon points="48,88 60,93 48,98" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.8"/>
        <polygon points="72,88 60,93 72,98" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.8"/>
        <circle cx="60" cy="93" r="3.5" fill="${P.gold}" stroke="${P.ink}" stroke-width="1.6"/>
        <!-- Ears -->
        <polygon points="28,46 30,16 50,34" fill="#9BB0C4" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="32,41 33,23 45,35" fill="${P.rose}"/>
        <polygon points="92,46 90,16 70,34" fill="#9BB0C4" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="88,41 87,23 75,35" fill="${P.rose}"/>
        <!-- Cat Head -->
        <ellipse cx="60" cy="58" rx="32" ry="28" fill="#9BB0C4" stroke="${P.ink}" stroke-width="2.4"/>
        <!-- Muzzle -->
        <ellipse cx="60" cy="69" rx="17" ry="12" fill="${P.cream}" stroke="${P.ink}" stroke-width="1.6"/>
        <!-- Big green/gold eyes -->
        <ellipse cx="47" cy="51" rx="7.5" ry="9" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2"/>
        <ellipse cx="73" cy="51" rx="7.5" ry="9" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2"/>
        <circle cx="48" cy="51" r="4.2" fill="${P.sage}"/>
        <circle cx="72" cy="51" r="4.2" fill="${P.sage}"/>
        <circle cx="48" cy="51" r="2.2" fill="${P.ink}"/>
        <circle cx="72" cy="51" r="2.2" fill="${P.ink}"/>
        <circle cx="50" cy="48.5" r="1.4" fill="#FFFFFF"/>
        <circle cx="74" cy="48.5" r="1.4" fill="#FFFFFF"/>
        <!-- Nose & Whiskers -->
        <polygon points="60,61 55,66 65,66" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="25" y1="62" x2="43" y2="65" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="24" y1="70" x2="42" y2="70" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="95" y1="62" x2="77" y2="65" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="96" y1="70" x2="78" y2="70" stroke="${P.ink}" stroke-width="1.8" stroke-linecap="round"/>
        ${mouthHtml}
      </svg>`;
  }

  function toysBackdrop() {
    return `
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- Cute Toy Car (top-left) -->
        <g transform="translate(55, 190) rotate(-8)">
          <path d="M12 42 L22 20 H58 L70 42 H78 V58 H6 V42 Z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.5"/>
          <rect x="26" y="24" width="13" height="13" rx="3" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/>
          <rect x="43" y="24" width="14" height="13" rx="3" fill="${P.sky}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="24" cy="58" r="9" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.4"/>
          <circle cx="58" cy="58" r="9" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.4"/>
        </g>
        <!-- Cute Toy Bike (top-right) -->
        <g transform="translate(1275, 210) rotate(7)">
          <circle cx="20" cy="48" r="14" fill="none" stroke="${P.ink}" stroke-width="3.2"/>
          <circle cx="62" cy="48" r="14" fill="none" stroke="${P.ink}" stroke-width="3.2"/>
          <path d="M20 48 L36 26 H54 L62 48 M36 26 L44 48 H20 M52 20 H60" fill="none" stroke="${P.sky}" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="31" y1="22" x2="40" y2="22" stroke="${P.gold}" stroke-width="3.8" stroke-linecap="round"/>
        </g>
        <!-- Colourful Toy Blocks (mid-left) -->
        <g transform="translate(46, 515) rotate(6)">
          <rect x="0" y="34" width="34" height="34" rx="6" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.4"/>
          <rect x="38" y="34" width="34" height="34" rx="6" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.4"/>
          <rect x="19" y="0" width="34" height="34" rx="6" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.4"/>
          <text x="17" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="${P.ink}">A</text>
          <text x="55" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="${P.ink}">B</text>
          <text x="36" y="23" text-anchor="middle" font-size="18" font-weight="800" fill="${P.ink}">C</text>
        </g>
        <!-- Toy Train (mid-right) -->
        <g transform="translate(1250, 520) rotate(-6)">
          <rect x="8" y="24" width="58" height="28" rx="6" fill="${P.sky}" stroke="${P.ink}" stroke-width="2.5"/>
          <rect x="44" y="8" width="22" height="22" rx="4" fill="${P.gold}" stroke="${P.ink}" stroke-width="2.4"/>
          <rect x="14" y="10" width="10" height="14" fill="${P.rose}" stroke="${P.ink}" stroke-width="2"/>
          <circle cx="20" cy="56" r="8" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="40" cy="56" r="8" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="58" cy="56" r="8" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
        <!-- Flying Kite (bottom-left) -->
        <g transform="translate(95, 740) rotate(-14)">
          <polygon points="28,0 56,28 28,64 0,28" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.4"/>
          <line x1="28" y1="0" x2="28" y2="64" stroke="${P.gold}" stroke-width="2"/>
          <line x1="0" y1="28" x2="56" y2="28" stroke="${P.gold}" stroke-width="2"/>
          <path d="M28 64 Q36 82 22 96" fill="none" stroke="${P.ink}" stroke-width="2"/>
        </g>
        <!-- Toy Scooter / Car (bottom-right) -->
        <g transform="translate(1285, 745) rotate(8)">
          <path d="M10 38 L20 18 H52 L64 38 H72 V52 H6 V38 Z" fill="${P.sage}" stroke="${P.ink}" stroke-width="2.5"/>
          <circle cx="22" cy="52" r="8.5" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.2"/>
          <circle cx="54" cy="52" r="8.5" fill="${P.brown}" stroke="${P.ink}" stroke-width="2.2"/>
        </g>
      </svg>`;
  }

  return {
    logoMascot,
    cornerFlourish,
    headingUnderline,
    dividerLeaf,
    welcomeScene,
    mascotFace,
    storyScene,
    iconBadge,
    talkingTomSvg,
    toysBackdrop,
  };
})();
