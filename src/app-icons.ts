import { MARK_BLOCKS, MARK_SHADE } from './logos.js';

/** The seven official desktop & web icons use the Uniform Obsidian Glass Squircle 1024px shell. */
export const HANZO_APP_IDS = ['app', 'bot', 'command', 'dev', 'ide', 'studio', 'team'] as const;
export type HanzoAppId = (typeof HANZO_APP_IDS)[number];

const OBSIDIAN_SHELL_PREFIX =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">\n' +
  '  <defs>\n' +
  '    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">\n' +
  '      <stop offset="0%" stop-color="#19191b"/>\n' +
  '      <stop offset="28%" stop-color="#09090a"/>\n' +
  '      <stop offset="100%" stop-color="#000000"/>\n' +
  '    </linearGradient>\n' +
  '    <radialGradient id="topGlow" cx="50%" cy="6%" r="65%">\n' +
  '      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>\n' +
  '      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.03"/>\n' +
  '      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>\n' +
  '    </radialGradient>\n' +
  '    <linearGradient id="rimGrad" x1="0" y1="0" x2="0" y2="1">\n' +
  '      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>\n' +
  '      <stop offset="22%" stop-color="#ffffff" stop-opacity="0.12"/>\n' +
  '      <stop offset="75%" stop-color="#ffffff" stop-opacity="0.05"/>\n' +
  '      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.10"/>\n' +
  '    </linearGradient>\n' +
  '    <linearGradient id="glyphWhite" gradientUnits="userSpaceOnUse" x1="0" y1="220" x2="0" y2="800">\n' +
  '      <stop offset="0%" stop-color="#ffffff"/>\n' +
  '      <stop offset="75%" stop-color="#f4f4f7"/>\n' +
  '      <stop offset="100%" stop-color="#d8d8e0"/>\n' +
  '    </linearGradient>\n' +
  '    <linearGradient id="glyphShade" x1="0" y1="0" x2="1" y2="1">\n' +
  '      <stop offset="0%" stop-color="#ffffff"/>\n' +
  '      <stop offset="65%" stop-color="#ececf0"/>\n' +
  '      <stop offset="100%" stop-color="#d2d2da"/>\n' +
  '    </linearGradient>\n' +
  '    <clipPath id="shellClip">\n' +
  '      <path d="M 248.00,24.00 L 776.00,24.00 C 905.92,24.00 1000.00,118.08 1000.00,248.00 L 1000.00,776.00 C 1000.00,905.92 905.92,1000.00 776.00,1000.00 L 248.00,1000.00 C 118.08,1000.00 24.00,905.92 24.00,776.00 L 24.00,248.00 C 24.00,118.08 118.08,24.00 248.00,24.00 Z"/>\n' +
  '    </clipPath>\n' +
  '    \n' +
  '  </defs>\n\n' +
  '  <!-- Uniform Obsidian Glass Squircle Shell -->\n' +
  '  <path d="M 248.00,24.00 L 776.00,24.00 C 905.92,24.00 1000.00,118.08 1000.00,248.00 L 1000.00,776.00 C 1000.00,905.92 905.92,1000.00 776.00,1000.00 L 248.00,1000.00 C 118.08,1000.00 24.00,905.92 24.00,776.00 L 24.00,248.00 C 24.00,118.08 118.08,24.00 248.00,24.00 Z" fill="url(#bg)"/>\n' +
  '  <path d="M 248.00,24.00 L 776.00,24.00 C 905.92,24.00 1000.00,118.08 1000.00,248.00 L 1000.00,776.00 C 1000.00,905.92 905.92,1000.00 776.00,1000.00 L 248.00,1000.00 C 118.08,1000.00 24.00,905.92 24.00,776.00 L 24.00,248.00 C 24.00,118.08 118.08,24.00 248.00,24.00 Z" fill="url(#topGlow)"/>\n' +
  '  <path d="M 249.00,31.00 L 775.00,31.00 C 901.44,31.00 993.00,122.56 993.00,249.00 L 993.00,775.00 C 993.00,901.44 901.44,993.00 775.00,993.00 L 249.00,993.00 C 122.56,993.00 31.00,901.44 31.00,775.00 L 31.00,249.00 C 31.00,122.56 122.56,31.00 249.00,31.00 Z" fill="none" stroke="url(#rimGrad)" stroke-width="10"/>\n\n' +
  '  <!-- Centered Icon Glyph -->\n' +
  '  <g clip-path="url(#shellClip)">\n';

const OBSIDIAN_SHELL_SUFFIX = '\n  </g>\n</svg>\n';

/** Canonical centered glyphs for all 7 Obsidian Glass Squircle app icons. */
const CANONICAL_GLYPHS: Record<HanzoAppId, string> = {
  app:
    '    \n' +
    '    <!-- Top-left square -->\n' +
    '    <rect x="224" y="224" width="192" height="192" fill="url(#glyphWhite)"/>\n' +
    '    <!-- Top-right square -->\n' +
    '    <rect x="608" y="224" width="192" height="192" fill="url(#glyphWhite)"/>\n' +
    '    <!-- Bottom-left square -->\n' +
    '    <rect x="224" y="608" width="192" height="192" fill="url(#glyphWhite)"/>\n' +
    '    <!-- Bottom-right square -->\n' +
    '    <rect x="608" y="608" width="192" height="192" fill="url(#glyphWhite)"/>\n' +
    '    <!-- Center diagonal origami bridge -->\n' +
    '    <polygon points="416,416 800,416 608,608 224,608" fill="url(#glyphWhite)"/>\n' +
    '    <!-- Subtle origami fold shadows -->\n' +
    '    <polygon points="416,416 416,392 392,416" fill="#000000" fill-opacity="0.16"/>\n' +
    '    <polygon points="608,416 800,416 608,394" fill="#000000" fill-opacity="0.14"/>\n' +
    '    <polygon points="224,608 416,608 416,630" fill="#000000" fill-opacity="0.14"/>\n' +
    '    <polygon points="608,608 632,608 608,632" fill="#000000" fill-opacity="0.16"/>\n' +
    '    ',
  bot:
    '    \n' +
    '    <rect x="164" y="330" width="696" height="364" rx="182" fill="url(#glyphWhite)"/>\n' +
    '    <rect x="296" y="466" width="148" height="92" rx="46" fill="#050506"/>\n' +
    '    <rect x="580" y="466" width="148" height="92" rx="46" fill="#050506"/>\n' +
    '    ',
  command:
    '    \n' +
    '    <path d="M 340 314\n' +
    '             C 264 314 214 374 196 462\n' +
    '             L 174 586\n' +
    '             C 162 652 204 712 266 712\n' +
    '             C 306 712 338 690 364 654\n' +
    '             L 400 604\n' +
    '             H 624\n' +
    '             L 660 654\n' +
    '             C 686 690 718 712 758 712\n' +
    '             C 820 712 862 652 850 586\n' +
    '             L 828 462\n' +
    '             C 810 374 760 314 684 314\n' +
    '             C 640 314 606 330 578 340\n' +
    '             H 446\n' +
    '             C 418 330 384 314 340 314 Z"\n' +
    '          fill="url(#glyphWhite)"/>\n' +
    '    <!-- D-pad -->\n' +
    '    <rect x="314" y="400" width="46" height="148" rx="23" fill="#050506"/>\n' +
    '    <rect x="263" y="451" width="148" height="46" rx="23" fill="#050506"/>\n' +
    '    <!-- 4 diamond buttons -->\n' +
    '    <circle cx="672" cy="422" r="28" fill="#050506"/>\n' +
    '    <circle cx="672" cy="526" r="28" fill="#050506"/>\n' +
    '    <circle cx="618" cy="474" r="28" fill="#050506"/>\n' +
    '    <circle cx="726" cy="474" r="28" fill="#050506"/>\n' +
    '    ',
  dev:
    '    \n' +
    '    <path d="M 224 344 L 448 512 L 224 680"\n' +
    '          fill="none" stroke="url(#glyphWhite)" stroke-width="92"\n' +
    '          stroke-linecap="round" stroke-linejoin="round"/>\n' +
    '    <rect x="504" y="628" width="296" height="92" rx="46" fill="url(#glyphWhite)"/>\n' +
    '    ',
  ide:
    '    \n' +
    '    <path d="M 432 328 L 218 512 L 432 696"\n' +
    '          fill="none" stroke="url(#glyphWhite)" stroke-width="92"\n' +
    '          stroke-linecap="round" stroke-linejoin="round"/>\n' +
    '    <path d="M 592 328 L 806 512 L 592 696"\n' +
    '          fill="none" stroke="url(#glyphWhite)" stroke-width="92"\n' +
    '          stroke-linecap="round" stroke-linejoin="round"/>\n' +
    '    ',
  studio:
    '    <!-- Centered 4-point Studio star -->\n' +
    '    <path d="M 512 226\n' +
    '             C 526 402 598 486 798 512\n' +
    '             C 598 538 526 622 512 798\n' +
    '             C 498 622 426 538 226 512\n' +
    '             C 426 486 498 402 512 226 Z"\n' +
    '          fill="url(#glyphWhite)"/>',
  team:
    '    \n' +
    '    <!-- Back bubble (upper-right, tail pointing bottom-right, subtly recessed silver-white) -->\n' +
    '    <path d="M 456 226\n' +
    '             H 746\n' +
    '             C 804 226 846 268 846 326\n' +
    '             V 486\n' +
    '             C 846 534 818 570 778 582\n' +
    '             L 794 654\n' +
    '             C 798 672 778 684 762 674\n' +
    '             L 668 614\n' +
    '             H 456\n' +
    '             C 398 614 356 572 356 514\n' +
    '             V 326\n' +
    '             C 356 268 398 226 456 226 Z"\n' +
    '          fill="#c4c4cc"/>\n\n' +
    '    <!-- Front bubble (lower-left, tail pointing bottom-left, bright pure-white with dark separation halo) -->\n' +
    '    <path d="M 278 360\n' +
    '             H 576\n' +
    '             C 634 360 676 402 676 460\n' +
    '             V 618\n' +
    '             C 676 676 634 718 576 718\n' +
    '             H 366\n' +
    '             L 250 794\n' +
    '             C 234 804 214 792 218 774\n' +
    '             L 234 706\n' +
    '             C 198 692 178 658 178 618\n' +
    '             V 460\n' +
    '             C 178 402 220 360 278 360 Z"\n' +
    '          fill="#050506" stroke="#050506" stroke-width="44" stroke-linejoin="round"/>\n' +
    '    <path d="M 278 360\n' +
    '             H 576\n' +
    '             C 634 360 676 402 676 460\n' +
    '             V 618\n' +
    '             C 676 676 634 718 576 718\n' +
    '             H 366\n' +
    '             L 250 794\n' +
    '             C 234 804 214 792 218 774\n' +
    '             L 234 706\n' +
    '             C 198 692 178 658 178 618\n' +
    '             V 460\n' +
    '             C 178 402 220 360 278 360 Z"\n' +
    '          fill="url(#glyphWhite)"/>\n' +
    '    ',
};

/** Historical Team concept options retained under svg/apps/candidates/ for archival compatibility. */
export const HANZO_TEAM_OPTIONS = ['human-ai','connected-pair','nine-apps','four-apps','italic-hash','sharp-hash','angular-hash','origami-hash','zen-italic-hash'] as const;
export type HanzoTeamOption = typeof HANZO_TEAM_OPTIONS[number];
const TEAM_OPTION_GLYPHS: Record<HanzoTeamOption, string> = {"human-ai":"<g filter=\"url(#glyphshadow)\"><circle cx=\"390\" cy=\"347\" r=\"111\" fill=\"url(#metal)\"/><path d=\"M199 691V622C199 519 277 469 389 469C500 469 579 519 579 622V691Z\" fill=\"url(#metal)\"/><rect x=\"552\" y=\"316\" width=\"251\" height=\"189\" rx=\"80\" fill=\"url(#metal)\"/><rect x=\"599\" y=\"388\" width=\"62\" height=\"29\" rx=\"14.5\" fill=\"#101010\"/><rect x=\"694\" y=\"388\" width=\"62\" height=\"29\" rx=\"14.5\" fill=\"#101010\"/><path d=\"M558 689V642C558 570 616 527 676 527C741 527 799 571 799 642V689Z\" fill=\"url(#metal)\"/></g>","connected-pair":"<g filter=\"url(#glyphshadow)\"><circle cx=\"358\" cy=\"354\" r=\"105\" fill=\"url(#metal)\"/><rect x=\"554\" y=\"294\" width=\"238\" height=\"168\" rx=\"70\" fill=\"url(#metal)\"/><rect x=\"597\" y=\"357\" width=\"57\" height=\"28\" rx=\"14\" fill=\"#101010\"/><rect x=\"688\" y=\"357\" width=\"57\" height=\"28\" rx=\"14\" fill=\"#101010\"/><path d=\"M170 688V645C170 535 240 478 350 478C415 478 455 500 499 537C545 499 598 474 673 474C779 474 850 533 850 645V688Z\" fill=\"url(#metal)\"/><path d=\"M506 540V674\" stroke=\"#111\" stroke-width=\"25\" stroke-linecap=\"round\"/></g>","nine-apps":"<g filter=\"url(#glyphshadow)\"><rect x=\"222\" y=\"232\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"433\" y=\"232\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"644\" y=\"232\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"222\" y=\"416\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"433\" y=\"416\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"644\" y=\"416\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"222\" y=\"600\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"433\" y=\"600\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/><rect x=\"644\" y=\"600\" width=\"159\" height=\"147\" rx=\"33\" fill=\"url(#metal)\"/></g>","four-apps":"<g filter=\"url(#glyphshadow)\"><rect x=\"243\" y=\"215\" width=\"250\" height=\"250\" rx=\"48\" fill=\"url(#metal)\"/><rect x=\"531\" y=\"215\" width=\"250\" height=\"250\" rx=\"48\" fill=\"url(#metal)\"/><rect x=\"243\" y=\"503\" width=\"250\" height=\"250\" rx=\"48\" fill=\"url(#metal)\"/><rect x=\"531\" y=\"503\" width=\"250\" height=\"250\" rx=\"48\" fill=\"url(#metal)\"/></g>","italic-hash":"<g filter=\"url(#glyphshadow)\" fill=\"none\" stroke=\"url(#metal)\" stroke-width=\"92\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M445 268L353 685\"/><path d=\"M671 268L579 685\"/><path d=\"M220 416L804 403\"/><path d=\"M220 564L804 551\"/></g>","sharp-hash":"<g filter=\"url(#glyphshadow)\" fill=\"none\" stroke=\"url(#metal)\" stroke-width=\"87\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M451 264L348 685\"/><path d=\"M678 264L575 685\"/><path d=\"M269 429L774 388\"/><path d=\"M245 576L748 535\"/></g>","angular-hash":"<g filter=\"url(#glyphshadow)\" fill=\"none\" stroke=\"url(#metal)\" stroke-width=\"94\" stroke-linecap=\"square\" stroke-linejoin=\"miter\"><path d=\"M446 280L348 684\"/><path d=\"M672 280L574 684\"/><path d=\"M272 416L756 403\"/><path d=\"M253 562L737 549\"/></g>","origami-hash":"<g fill=\"url(#metal)\">\n  <path d=\"M433 265H519L425 758H339Z\"/>\n  <path d=\"M670 265H756L662 758H576Z\"/>\n  <path d=\"M182 407L842 389V475L182 493Z\"/>\n  <path d=\"M182 558L842 540V626L182 644Z\"/>\n</g>\n<!-- Two faceted paper-fold slivers, inspired by MARK_SHADE; no blur or drop shadow -->\n<g fill=\"#b9b9b9\">\n  <path d=\"M625 479L713 477L705 499L630 500Z\"/>\n  <path d=\"M370 552L454 550L466 532L380 534Z\"/>\n</g>","zen-italic-hash":"<g transform=\"translate(239 792) scale(0.9 -0.9)\" fill=\"url(#metal)\"><path d=\"M413.2 0L569.8 710L432.4 710L276.4 0Z\"/><path d=\"M525.6 163.4L552 282.6L25.8 282.6L-0.6 163.4Z\"/><path d=\"M173.8 0L330.4 710L193 710L37 0Z\"/><path d=\"M580.6 420.8L606 540L80.4 540L55 420.8Z\"/></g>"};
const CANDIDATE_DEFS = "<defs><filter id=\"edgeglow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"12\"/></filter><linearGradient id=\"tile\" x1=\"0\" y1=\"0\" x2=\"0.18\" y2=\"1\"><stop offset=\"0\" stop-color=\"#434343\"/><stop offset=\"0.08\" stop-color=\"#292929\"/><stop offset=\"0.27\" stop-color=\"#141414\"/><stop offset=\"0.67\" stop-color=\"#090909\"/><stop offset=\"1\" stop-color=\"#020202\"/></linearGradient><linearGradient id=\"outline\" x1=\"0\" y1=\"0\" x2=\"0.26\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.85\"/><stop offset=\".28\" stop-color=\"#bcbcbc\" stop-opacity=\".65\"/><stop offset=\"0.58\" stop-color=\"#6d6d6d\" stop-opacity=\".30\"/><stop offset=\"1\" stop-color=\"#f7f7f7\" stop-opacity=\".035\"/></linearGradient><linearGradient id=\"metal\" x1=\"0.05\" y1=\"0\" x2=\".83\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".38\" stop-color=\"#f9f9f9\"/><stop offset=\".83\" stop-color=\"#ededed\"/><stop offset=\"1\" stop-color=\"#bcbcbc\"/></linearGradient><linearGradient id=\"highlight\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".55\"/><stop offset=\".65\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><filter id=\"glyphshadow\" x=\"-20%\" y=\"-20%\" width=\"150%\" height=\"155%\"><feDropShadow dx=\"0\" dy=\"7\" stdDeviation=\"4.5\" flood-color=\"#000\" flood-opacity=\".60\"/></filter><clipPath id=\"bounds\"><rect x=\"8\" y=\"8\" width=\"1008\" height=\"1008\" rx=\"232\"/></clipPath></defs>";
const CANDIDATE_BG = "<rect x=\"8\" y=\"8\" width=\"1008\" height=\"1008\" rx=\"232\" fill=\"url(#tile)\"/>";
const CANDIDATE_SHINE = "<g clip-path=\"url(#bounds)\"><ellipse cx=\"502\" cy=\"-230\" rx=\"740\" ry=\"550\" fill=\"url(#highlight)\" opacity=\"0.18\"/></g>";
const CANDIDATE_RIM = "<path d=\"M239 14 C114 14 14 114 14 238 M239 14 H785 C909 14 1010 115 1010 238\" fill=\"none\" stroke=\"#fff\" stroke-width=\"18\" opacity=\".28\" filter=\"url(#edgeglow)\"/>";
const CANDIDATE_TOP_PATH = "<path d=\"M240 13 H784 C912 13 1010 111 1010 241\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" opacity=\".29\"/>";
const CANDIDATE_EDGE = "<rect x=\"11\" y=\"11\" width=\"1002\" height=\"1002\" rx=\"229\" fill=\"none\" stroke=\"url(#outline)\" stroke-width=\"4\"/>";
const CANDIDATE_SCOPED_IDS = ['tile', 'outline', 'metal', 'highlight', 'glyphshadow', 'bounds', 'edgeglow'] as const;

const candidateMark = (x: number, y: number, scale: number, withShadow = true): string =>
  '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')"' +
  (withShadow ? ' filter="url(#glyphshadow)"' : '') + '>' +
  MARK_BLOCKS.map(d => '<path d="' + d + '" fill="url(#metal)"/>').join('') +
  MARK_SHADE.map(d => '<path d="' + d + '" fill="#dddddd" opacity=".48"/>').join('') +
  '</g>';

function renderCandidateSvg(identity: string, graphic: string): string {
  const cleanDefs = identity === 'team-origami-hash' || identity === 'team-zen-italic-hash'
    ? CANDIDATE_DEFS.replace(/<filter id="glyphshadow"[^>]*>[\s\S]*?<\/filter>/, '')
    : CANDIDATE_DEFS;
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" role="img" aria-label="Hanzo ' + identity + ' Dock icon">\n' +
    cleanDefs + '\n' + CANDIDATE_BG + '\n' + CANDIDATE_SHINE + '\n' + CANDIDATE_RIM + '\n' + CANDIDATE_TOP_PATH + '\n' + CANDIDATE_EDGE + '\n' + graphic + '\n</svg>';
  for (const id of CANDIDATE_SCOPED_IDS) {
    out = out.split('id="' + id + '"').join('id="hanzo-' + identity + '-' + id + '"')
             .split('url(#' + id + ')').join('url(#hanzo-' + identity + '-' + id + ')');
  }
  return out;
}

/** Production canonical Uniform Obsidian Glass Squircle app icons (1024x1024). */
export function getHanzoAppIconSVG(app: HanzoAppId): string {
  return OBSIDIAN_SHELL_PREFIX + CANONICAL_GLYPHS[app] + OBSIDIAN_SHELL_SUFFIX;
}

/** Standalone historical Team concept variants under svg/apps/candidates/. */
export function getHanzoTeamOptionSVG(option: HanzoTeamOption): string {
  return renderCandidateSvg('team-' + option, TEAM_OPTION_GLYPHS[option] + candidateMark(745, 760, 2.31, option !== 'origami-hash' && option !== 'zen-italic-hash'));
}

export function getHanzoAppIconDataUrl(app: HanzoAppId): string {
  return 'data:image/svg+xml,' + encodeURIComponent(getHanzoAppIconSVG(app));
}
