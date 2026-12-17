/**
 * "Recorrido" timeline: a git-style graph of the path from IT support to web
 * development. The lanes are an SVG laid out from the real position of each
 * dot, and the coloured line is drawn up to a reading line as the page
 * scrolls; steps the line has passed light up.
 *
 * With reduced motion the whole graph is drawn at once. Without JS the list
 * is simply not rendered, like the projects grid.
 */

import { qs, el, clear, prefersReducedMotion } from './core/dom.js';
import { t, localized, getLang, onLangChange } from './i18n/i18n.js';
import { journey } from './data/journey.js';
import { projects } from './data/projects.js';
import { openProjectDialog } from './ui/project-dialog.js';
import { observeReveals } from './reveal.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
/** The line is drawn down to this fraction of the viewport height. */
const READING_LINE = 0.62;
/** Vertical length of the curve where a lane branches off or merges. */
const CURVE = 48;

const TAG_KEYS = {
  it: 'journeyTagIt',
  dev: 'journeyTagDev',
  branch: 'journeyTagBranch',
  merge: 'journeyTagMerge',
  head: 'journeyTagHead',
};

let list = null;
let svg = null;
let clipRect = null;
let points = [];
let frame = 0;

const svgEl = (tag, attributes = {}) => {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, String(value)));
  return node;
};

/** "Mesa 2.0 — portal de soporte IT" → "Mesa 2.0". */
const shortName = (project, lang) => localized(project.title, lang).split(' — ')[0];

function createProjectButton(project, lang) {
  const name = shortName(project, lang);

  return el('li', {}, [
    el('button', {
      type: 'button',
      class: 'journey-project',
      'aria-haspopup': 'dialog',
      'aria-label': t('journeyOpenProject', { name }),
      text: name,
      on: { click: (event) => openProjectDialog(project, getLang(), event.currentTarget) },
    }),
  ]);
}

function createStep(step, lang) {
  const related = (step.projects ?? [])
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  return el('li', { class: 'journey-step reveal', dataset: { lane: step.lane, tag: step.tag } }, [
    el('p', { class: 'journey-date', text: localized(step.date, lang) }),
    el('span', { class: 'journey-dot', 'aria-hidden': 'true' }),
    el('div', { class: 'journey-body' }, [
      el('p', { class: 'journey-tag', text: t(TAG_KEYS[step.tag]) }),
      el('h4', { class: 'journey-step-title', text: localized(step.title, lang) }),
      el('p', { class: 'journey-text', text: localized(step.text, lang) }),
      related.length > 0
        ? el(
            'ul',
            { class: 'journey-projects', 'aria-label': t('journeyProjectsLabel') },
            related.map((project) => createProjectButton(project, lang))
          )
        : null,
    ]),
  ]);
}

function createGraph() {
  svg = svgEl('svg', { class: 'journey-graph', 'aria-hidden': 'true', focusable: 'false' });
  const defs = svgEl('defs');
  const clip = svgEl('clipPath', { id: 'journeyClip' });
  clipRect = svgEl('rect', { x: -40, y: 0, width: 400, height: 0 });
  clip.append(clipRect);
  defs.append(clip);

  const track = svgEl('g', { class: 'journey-track' });
  const live = svgEl('g', { class: 'journey-live', 'clip-path': 'url(#journeyClip)' });
  ['it', 'dev'].forEach((lane) => {
    track.append(svgEl('path', { class: `journey-path journey-path--${lane}` }));
    live.append(svgEl('path', { class: `journey-path journey-path--${lane}` }));
  });

  svg.append(defs, track, live);
  return svg;
}

/**
 * Dot centres in list coordinates. offsetTop/offsetLeft ignore transforms,
 * so steps still waiting for their reveal (translated 24px) measure right.
 */
function measure() {
  points = [...list.querySelectorAll('.journey-step')].map((step) => {
    const dot = step.querySelector('.journey-dot');
    return {
      step,
      lane: step.dataset.lane,
      x: step.offsetLeft + dot.offsetLeft + dot.offsetWidth / 2,
      y: step.offsetTop + dot.offsetTop + dot.offsetHeight / 2,
    };
  });
}

function bend(fromX, fromY, toX, toY) {
  const mid = (fromY + toY) / 2;
  return `C ${fromX} ${mid} ${toX} ${mid} ${toX} ${toY}`;
}

function layoutGraph() {
  if (!list || !svg) return;
  measure();

  const itDots = points.filter((point) => point.lane === 'it');
  const devDots = points.filter((point) => point.lane !== 'it');
  const merge = points.find((point) => point.lane === 'merge');
  if (itDots.length === 0 || devDots.length === 0) return;

  const itX = itDots[0].x;
  const devX = devDots[0].x;
  const branch = devDots[0];
  const last = devDots[devDots.length - 1];

  // Support lane: straight down, then into the dev lane at the merge.
  let itPath = `M ${itX} ${itDots[0].y}`;
  if (merge) {
    itPath += ` L ${itX} ${merge.y - CURVE} ${bend(itX, merge.y - CURVE, devX, merge.y)}`;
  } else {
    itPath += ` L ${itX} ${itDots[itDots.length - 1].y}`;
  }

  // Dev lane: leaves the support lane just above its first dot.
  const branchFrom = Math.max(itDots[0].y, branch.y - CURVE);
  const devPath = `M ${itX} ${branchFrom} ${bend(itX, branchFrom, devX, branch.y)} L ${devX} ${last.y}`;

  const width = list.offsetWidth;
  const height = list.offsetHeight;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);
  clipRect.setAttribute('width', width + 80);

  svg.querySelectorAll('.journey-path--it').forEach((path) => path.setAttribute('d', itPath));
  svg.querySelectorAll('.journey-path--dev').forEach((path) => path.setAttribute('d', devPath));

  update();
}

function update() {
  frame = 0;
  if (!list || !clipRect) return;

  const height = list.offsetHeight;
  const reached = prefersReducedMotion()
    ? height
    : window.innerHeight * READING_LINE - list.getBoundingClientRect().top;

  clipRect.setAttribute('height', Math.max(0, Math.min(reached, height)));
  points.forEach((point) => point.step.classList.toggle('is-reached', point.y <= reached));
}

const requestUpdate = () => {
  if (!frame) frame = window.requestAnimationFrame(update);
};

function render() {
  const lang = getLang();
  clear(list);
  list.append(...journey.map((step) => createStep(step, lang)));
  observeReveals(list);
  layoutGraph();
}

export function initJourney() {
  list = qs('#journeyList');
  if (!list) return;

  // The SVG sits beside the <ol> (an <ol> may only hold <li>), in the same
  // positioned wrapper, so both share one coordinate space.
  list.before(createGraph());
  render();
  onLangChange(render);

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(layoutGraph).observe(list);
  // Webfonts change line heights after first paint.
  document.fonts?.ready.then(layoutGraph);
}
