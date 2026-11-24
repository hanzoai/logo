import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { HANZO_APP_IDS, getHanzoAppIconSVG, HANZO_TEAM_OPTIONS, getHanzoTeamOptionSVG } from '../dist/app-icons.js';
import { MARK_BLOCKS, MARK_SHADE } from '../dist/logos.js';

assert.deepEqual(
  [...HANZO_APP_IDS],
  ['app', 'bot', 'command', 'dev', 'ide', 'studio', 'team'],
  'HANZO_APP_IDS must include all 7 canonical Obsidian Dock icons'
);

const SHELL_PATH =
  'M 248.00,24.00 L 776.00,24.00 C 905.92,24.00 1000.00,118.08 1000.00,248.00 L 1000.00,776.00 C 1000.00,905.92 905.92,1000.00 776.00,1000.00 L 248.00,1000.00 C 118.08,1000.00 24.00,905.92 24.00,776.00 L 24.00,248.00 C 24.00,118.08 118.08,24.00 248.00,24.00 Z';

for (const app of HANZO_APP_IDS) {
  const svg = getHanzoAppIconSVG(app);
  assert.equal(
    svg,
    readFileSync(new URL('../svg/apps/hanzo-' + app + '.svg', import.meta.url), 'utf8'),
    app + ': checked-in SVG differs from generated package SVG'
  );
  assert.equal(
    svg,
    readFileSync(new URL('../dist/apps/hanzo-' + app + '.svg', import.meta.url), 'utf8'),
    app + ': dist SVG differs from generated package SVG'
  );
  assert.equal((svg.match(/<svg\b/g) || []).length, 1, app + ': expected single <svg>');
  assert.equal((svg.match(/<\/svg>/g) || []).length, 1, app + ': expected single </svg>');
  assert.ok(svg.includes('width="1024" height="1024" viewBox="0 0 1024 1024"'), app + ': expected 1024x1024 canvas');
  assert.ok(svg.includes(SHELL_PATH), app + ': missing Uniform Obsidian Glass Squircle shell');
  assert.ok(svg.includes('clip-path="url(#shellClip)"'), app + ': missing shellClip group');

  for (const size of [32, 64, 128, 256, 512, 1024]) {
    const { info } = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    assert.equal(info.height, size);
  }

  const { data, info } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity, count = 0;
  for (let y = 180; y < 840; y++) {
    for (let x = 140; x < 884; x++) {
      const i = (y * info.width + x) * info.channels;
      if (data[i] > 160 && data[i + 1] > 160 && data[i + 2] > 160) {
        count++;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
  }
  assert.ok(count > 60000, app + ': primary glyph lacks visual weight (' + count + ')');
  assert.ok(right - left >= 550 && right - left <= 720, app + ': primary glyph horizontal footprint drift');
  assert.ok(Math.abs((left + right) / 2 - 512) <= 25, app + ': primary glyph not horizontally centered');
  assert.ok(Math.abs((top + bottom) / 2 - 512) <= 5, app + ': primary glyph not vertically centered');
}

// Verify per-icon canonical geometry
const appIcon = getHanzoAppIconSVG('app');
assert.ok(appIcon.includes('points="416,416 800,416 608,608 224,608"'), 'Hanzo App missing 3D folded origami bridge');

const bot = getHanzoAppIconSVG('bot');
assert.ok(bot.includes('x="164" y="330" width="696" height="364" rx="182"'), 'Hanzo Bot pill visor drifted');
assert.ok(bot.includes('x="296" y="466" width="148" height="92"'), 'Hanzo Bot left eye drifted');
assert.ok(bot.includes('x="580" y="466" width="148" height="92"'), 'Hanzo Bot right eye drifted');

const command = getHanzoAppIconSVG('command');
assert.ok(command.includes('M 340 314') && command.includes('cx="672" cy="422" r="28"'), 'Hanzo Command controller drifted');

const dev = getHanzoAppIconSVG('dev');
assert.ok(dev.includes('M 224 344 L 448 512 L 224 680') && dev.includes('x="504" y="628" width="296" height="92"'), 'Hanzo Dev >_ glyph drifted');

const ide = getHanzoAppIconSVG('ide');
assert.ok(ide.includes('M 432 328 L 218 512 L 432 696') && ide.includes('M 592 328 L 806 512 L 592 696'), 'Hanzo IDE <> glyph drifted');

const studio = getHanzoAppIconSVG('studio');
assert.ok(studio.includes('M 512 226') && studio.includes('798 512') && studio.includes('512 798') && studio.includes('226 512'), 'Hanzo Studio single centered 4-point star drifted');
const studioClipBody = studio.split('<g clip-path="url(#shellClip)">')[1].split('</g>')[0];
assert.equal((studioClipBody.match(/<path\b/g) || []).length, 1, 'Hanzo Studio must have a single 4-point star path (no 3-sparkle cluster)');

const team = getHanzoAppIconSVG('team');
assert.ok(team.includes('M 456 226') && team.includes('fill="#c4c4cc"'), 'Hanzo Team back chat bubble missing');
assert.ok(team.includes('M 278 360') && team.includes('stroke="#050506" stroke-width="44"'), 'Hanzo Team front chat bubble with separation halo missing');
assert.ok(!team.includes('M413.2 0L569.8 710'), 'Hanzo Team must use dual overlapping chat bubbles, not the legacy # hash');

console.log('All 7 canonical Obsidian Dock icons (app, bot, command, dev, ide, studio, team) verified');

for (const option of HANZO_TEAM_OPTIONS) {
  const icon = getHanzoTeamOptionSVG(option);
  assert.equal(icon, readFileSync(new URL('../svg/apps/candidates/hanzo-team-' + option + '.svg', import.meta.url), 'utf8'), option + ': Team candidate SVG drift');
  for (const d of [...MARK_BLOCKS, ...MARK_SHADE]) assert.ok(icon.includes('d="' + d + '"'), option + ': H path missing');
  for (const size of [32, 64, 128, 256, 512, 1024]) {
    const { info } = await sharp(Buffer.from(icon)).resize(size, size).png().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    assert.equal(info.height, size);
  }
}
console.log('Historical Team candidate archive verified');
