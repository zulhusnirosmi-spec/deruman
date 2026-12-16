/* Siluet sisi kenderaan (SVG) mengikut jenis badan. Hadapan kenderaan di sebelah kiri. */
(function () {
  const W = (x, r) => `<g class="wheel"><circle cx="${x}" cy="118" r="${r}"/><circle class="hub" cx="${x}" cy="118" r="${r * 0.45}"/></g>`;
  const arch = (a, b) => `L${b},116 A26,26 0 0 0 ${a},116`;

  const BADAN = {
    hatchback: {
      body: `M26,112 L27,97 Q29,88 46,86 L112,80 Q140,57 178,47 L276,45 Q296,46 312,60 Q336,80 348,94 L350,110 Q349,116 342,116 ${arch(274, 326)} L121,116 A26,26 0 0 0 69,116 L32,116 Q26,116 26,112 Z`,
      win: `M122,79 Q146,60 180,53 L222,52 L222,78 Z M228,52 L272,51 Q292,52 306,64 L318,76 L228,78 Z`,
      wheels: [95, 300]
    },
    sedan: {
      body: `M18,111 L20,97 Q22,88 40,86 L112,79 Q138,58 172,49 L250,47 Q276,49 302,72 L362,79 Q380,83 382,98 L382,110 Q380,116 372,116 ${arch(282, 334)} L122,116 A26,26 0 0 0 70,116 L26,116 Q18,116 18,111 Z`,
      win: `M122,78 Q144,61 174,55 L212,54 L212,77 Z M218,54 L248,54 Q270,56 290,74 L218,77 Z`,
      wheels: [96, 308]
    },
    suv: {
      body: `M18,108 L19,88 Q21,76 40,73 L104,67 Q128,44 158,35 L300,33 Q320,34 332,46 L370,70 Q382,77 382,92 L382,108 Q380,114 372,114 ${arch(280, 336)} L124,114 A28,28 0 0 0 68,114 L26,114 Q18,114 18,108 Z`,
      win: `M116,66 Q138,47 162,41 L208,40 L208,66 Z M214,40 L262,40 L262,66 L214,66 Z M268,40 L298,40 Q314,41 324,52 L338,66 L268,66 Z`,
      wheels: [96, 308], big: true
    },
    mpv: {
      body: `M18,109 L19,92 Q21,83 38,80 L80,74 Q106,44 138,34 L340,31 Q358,32 366,48 L378,80 Q382,90 382,100 L382,109 Q380,115 372,115 ${arch(282, 336)} L122,115 A27,27 0 0 0 68,115 L26,115 Q18,115 18,109 Z`,
      win: `M92,72 Q114,46 142,40 L190,39 L190,70 Z M196,39 L262,38 L262,69 L196,70 Z M268,38 L338,37 Q352,38 358,52 L364,68 L268,69 Z`,
      wheels: [95, 309]
    },
    pikap: {
      body: `M16,108 L17,88 Q19,77 38,75 L104,69 Q124,44 148,36 L226,34 Q238,35 241,48 L244,70 L380,70 Q384,71 384,76 L384,108 Q382,114 374,114 ${arch(282, 338)} L124,114 A28,28 0 0 0 68,114 L24,114 Q16,114 16,108 Z`,
      win: `M114,68 Q132,46 152,41 L188,40 L188,67 Z M194,40 L228,40 Q234,41 235,50 L236,67 L194,67 Z`,
      wheels: [96, 310], big: true
    }
  };

  function motoSVG(cls) {
    return `<svg class="silhouette ${cls || ""}" viewBox="0 0 400 160" role="img" aria-label="Siluet motosikal">
      <ellipse class="shadow" cx="200" cy="148" rx="150" ry="5"/>
      <path class="frame" d="M112,114 L146,44 M128,40 L164,36 M292,114 L232,104" fill="none" stroke-width="7" stroke-linecap="round"/>
      <g class="wheel"><circle cx="112" cy="114" r="32"/><circle class="hub" cx="112" cy="114" r="11"/></g>
      <g class="wheel"><circle cx="292" cy="114" r="32"/><circle class="hub" cx="292" cy="114" r="11"/></g>
      <path class="body" d="M140,48 L162,42 L176,90 L198,99 L226,97 L238,76 L298,70 L326,62 L322,84 L294,98 L262,102 L232,110 L196,114 L160,106 Z"/>
      <path class="win" d="M206,66 Q252,52 310,58 L308,68 Q258,64 212,74 Z"/>
      <circle class="body" cx="150" cy="56" r="6"/>
    </svg>`;
  }

  window.SILUET = BADAN;
  window.carSVG = function (badan, cls) {
    if (badan === "motosikal") return motoSVG(cls);
    const b = BADAN[badan] || BADAN.sedan;
    const r = b.big ? 23 : 21;
    return `<svg class="silhouette ${cls || ""}" viewBox="0 0 400 160" role="img" aria-label="Siluet ${badan}">
      <ellipse class="shadow" cx="200" cy="140" rx="180" ry="6"/>
      <path class="body" d="${b.body}"/>
      <path class="win" d="${b.win}"/>
      ${W(b.wheels[0], r)}${W(b.wheels[1], r)}
    </svg>`;
  };
})();
