// A logo do GIEB (chapéu sobre bigorna), traçada a partir do arquivo enviado pelo grupo.
// As formas usam a cor do texto ao redor (currentColor).
const HAT_PATH =
  "M936 1208 c-34 -1 -96 -7 -101 -9 0 -1 -5 -2 -10 -2 -62 -11 -138 -38 -197 -71 -140 -77 -230 -188 -264 -325 -5 -18 -6 -21 -12 -57 -5 -26 -5 -27 -14 -65 -8 -33 -9 -34 -16 -34 -2 0 -15 1 -28 2 -101 8 -150 0 -200 -33 -55 -35 -86 -103 -77 -164 0 -4 2 -12 3 -17 19 -131 167 -266 322 -295 12 -3 20 -4 58 -9 75 -10 224 -12 334 -5 29 2 72 6 82 7 3 0 10 1 15 2 5 0 13 1 19 2 5 0 16 2 23 2 7 1 21 3 30 4 33 4 42 5 60 6 32 2 35 2 45 4 29 4 74 6 166 9 23 0 76 -1 98 -3 6 -1 19 -1 29 -2 15 -1 43 -4 55 -6 3 0 11 -2 19 -3 32 -4 95 -15 160 -30 19 -4 42 -9 51 -10 9 -2 21 -5 26 -6 4 -1 11 -2 14 -3 35 -7 78 -23 106 -39 86 -47 116 -54 124 -27 4 12 3 19 -5 34 -25 51 -77 101 -149 141 -26 15 -52 30 -56 33 -9 6 -9 8 -6 109 3 64 3 156 2 193 -2 38 -6 91 -10 115 0 5 -2 16 -3 23 -3 22 -13 70 -15 73 0 0 -1 5 -3 11 -18 71 -59 153 -104 208 -80 96 -184 165 -312 204 -70 22 -113 29 -222 33 -5 1 -21 0 -37 0z";
const ANVIL_PATH =
  "M435 1113 c-59 -1 -82 -3 -151 -15 -16 -3 -42 -7 -57 -10 -42 -6 -97 -18 -126 -27 -75 -22 -92 -34 -80 -56 11 -21 30 -28 84 -30 57 -2 93 -6 144 -13 38 -6 92 -18 124 -28 4 -2 15 -5 24 -8 15 -4 60 -21 71 -25 3 -2 13 -7 23 -11 10 -4 18 -8 19 -8 0 0 6 -4 14 -7 25 -12 68 -35 102 -56 10 -6 23 -14 30 -18 49 -29 79 -60 103 -105 41 -75 55 -190 33 -270 -22 -81 -110 -141 -241 -162 -42 -7 -42 -7 -152 -8 -95 0 -99 -1 -101 -2 -3 -3 -3 -233 0 -236 3 -3 1646 -3 1649 0 2 3 2 233 0 236 -2 1 -4 1 -131 1 -180 0 -195 0 -253 12 -138 26 -220 104 -225 213 -5 129 64 204 204 221 10 1 31 1 81 2 66 1 74 1 108 4 54 6 79 10 135 24 49 11 139 45 163 59 1 1 8 5 15 9 99 53 166 135 166 203 1 18 -2 24 -14 30 -10 6 11 5 -323 5 -343 0 -321 -1 -351 7 -29 7 -49 16 -75 33 -26 18 -62 31 -94 34 -7 1 -131 1 -356 1 -190 1 -391 1 -447 1 -57 1 -108 1 -115 0z";

type MarkProps = { className?: string };

export function LogoMark({ className }: MarkProps) {
  return (
    <svg viewBox="222 238 624 624" fill="currentColor" aria-hidden="true" className={className}>
      <path d={HAT_PATH} transform="translate(303 550) scale(0.25 -0.25)" />
      <path d={ANVIL_PATH} transform="translate(256 857) scale(0.25 -0.25)" />
    </svg>
  );
}

export function HatMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 469 306" fill="currentColor" aria-hidden="true" className={className}>
      <path d={HAT_PATH} transform="translate(0 306) scale(0.25 -0.25)" />
    </svg>
  );
}

export function AnvilMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 557 282" fill="currentColor" aria-hidden="true" className={className}>
      <path d={ANVIL_PATH} transform="translate(0 282) scale(0.25 -0.25)" />
    </svg>
  );
}
