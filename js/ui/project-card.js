/**
 * Featured project card — the compact entry shown in the projects grid.
 *
 * The card carries just enough to decide whether a project is worth a look:
 * cover, title, one-line kicker, a clamped summary and the first few
 * technologies. The full brief (whole summary, highlights, complete stack)
 * lives in the project dialog (`project-dialog.js`), opened from the card.
 */

import { el } from '../core/dom.js';
import { icon } from './icons.js';
import { t, localized } from '../i18n/i18n.js';
import { openProjectDialog } from './project-dialog.js';

const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' };

/** How many technologies the compact card shows before "+N". */
const CARD_STACK_LIMIT = 4;
/** Spotlight cards have room for more technologies and two highlights. */
const SPOTLIGHT_STACK_LIMIT = 7;
const SPOTLIGHT_HIGHLIGHTS = 2;

export function createActionLink(href, label, iconName) {
  return el('a', { class: 'link-arrow', href, ...NEW_TAB }, [
    label,
    el('span', { html: icon(iconName) }),
  ]);
}

/** "#018 · 2026" plus the main language. Shared with the dialog header. */
export function createMeta(project) {
  const index = [project.ticket ? `#${project.ticket}` : null, project.year]
    .filter(Boolean)
    .join(' · ');

  return el('div', { class: 'card-top' }, [
    el('span', { class: 'card-index', text: index }),
    project.language ? el('span', { class: 'card-lang', text: project.language }) : null,
  ]);
}

function createStack(project, limit = CARD_STACK_LIMIT) {
  const stack = project.stack ?? [];
  if (stack.length === 0) return null;

  const visible = stack.slice(0, limit);
  const hidden = stack.length - visible.length;

  return el('div', { class: 'card-tags' }, [
    ...visible.map((technology) => el('span', { class: 'pill', text: technology })),
    hidden > 0
      ? el('span', {
          class: 'pill pill-more',
          text: `+${hidden}`,
          title: stack.slice(limit).join(', '),
        })
      : null,
  ]);
}

/** Demo + code links, shared by the card and the dialog. */
export function createLinks(project) {
  const links = [];

  if (project.demo) {
    links.push(createActionLink(project.demo, t(project.demoLabelKey ?? 'linkLive'), 'arrowUpRight'));
  }
  if (project.repo) {
    links.push(createActionLink(project.repo, t('linkCode'), 'github'));
  }

  return links;
}

function createActions(project, lang) {
  const title = localized(project.title, lang);

  const details = el(
    'button',
    {
      type: 'button',
      class: 'card-details-btn',
      'aria-haspopup': 'dialog',
      'aria-label': t('cardDetailsLabel', { title }),
      on: { click: (event) => openProjectDialog(project, lang, event.currentTarget) },
    },
    [t('cardDetails'), el('span', { html: icon('plus') })]
  );

  return el('div', { class: 'card-actions' }, [details, ...createLinks(project)]);
}

/**
 * Cover image shown at the top of featured cards. Decorative: the project
 * title sits right below, so an empty alt avoids screen readers repeating it.
 */
export function createCover(project, { lazy = true, focus } = {}) {
  if (!project.image) return null;

  return el('div', { class: 'card-cover' }, [
    el('img', {
      src: project.image,
      style: focus ? `object-position: ${focus}` : undefined,
      alt: '',
      width: '1280',
      height: '800',
      loading: lazy ? 'lazy' : 'eager',
      decoding: 'async',
    }),
  ]);
}

function createTopHighlights(project, lang) {
  const items = localized(project.highlights, lang);
  if (!Array.isArray(items) || items.length === 0) return null;

  return el(
    'ul',
    { class: 'card-highlights spotlight-highlights' },
    items.slice(0, SPOTLIGHT_HIGHLIGHTS).map((item) => el('li', { text: item }))
  );
}

/**
 * Large horizontal card for the projects in the spotlight row: cover on one
 * side, and on the other the summary, the first highlights and more of the
 * stack. The full brief still opens in the same dialog.
 *
 * @param {object} project entry from `js/data/projects.js`
 * @param {string} lang    current language code
 * @returns {HTMLElement} a fully rendered spotlight card
 */
export function createSpotlightCard(project, lang) {
  return el(
    'article',
    {
      class: 'project-card project-card--spotlight reveal',
      dataset: { id: project.id, categories: project.categories.join(' ') },
    },
    [
      createCover(project, { lazy: false, focus: project.coverFocus }),
      el('div', { class: 'spotlight-body' }, [
        createMeta(project),
        el('h3', { class: 'card-title', text: localized(project.title, lang) }),
        el('p', { class: 'card-kicker', text: localized(project.kicker, lang) }),
        el('p', { class: 'card-desc', text: localized(project.summary, lang) }),
        createTopHighlights(project, lang),
        createStack(project, SPOTLIGHT_STACK_LIMIT),
        createActions(project, lang),
      ]),
    ]
  );
}

/**
 * @param {object} project entry from `js/data/projects.js`
 * @param {string} lang    current language code
 * @returns {HTMLElement} a fully rendered card
 */
export function createProjectCard(project, lang) {
  return el(
    'article',
    {
      class: 'project-card reveal',
      dataset: { id: project.id, categories: project.categories.join(' ') },
    },
    [
      createCover(project),
      createMeta(project),
      el('h3', { class: 'card-title', text: localized(project.title, lang) }),
      el('p', { class: 'card-kicker', text: localized(project.kicker, lang) }),
      el('p', { class: 'card-desc', text: localized(project.summary, lang) }),
      createStack(project),
      createActions(project, lang),
    ]
  );
}
