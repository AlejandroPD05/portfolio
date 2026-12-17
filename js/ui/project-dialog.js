/**
 * Project dialog — the full technical brief of a featured project.
 *
 * One native <dialog> is created lazily and reused: `showModal()` gives focus
 * trapping, Escape to close and an inert page for free. Clicking the backdrop
 * also closes it, and focus goes back to the button that opened it.
 */

import { el, clear } from '../core/dom.js';
import { icon } from './icons.js';
import { t, localized } from '../i18n/i18n.js';
import { createCover, createLinks, createMeta } from './project-card.js';

let dialog = null;
let body = null;
let closeButton = null;
let returnFocusTo = null;
/** Whether the current pointer press started on the backdrop. */
let pressedOnBackdrop = false;

/** Send focus back to the button that opened the dialog. Idempotent. */
function restoreFocus() {
  const target = returnFocusTo;
  returnFocusTo = null;
  if (target?.isConnected) target.focus();
}

/**
 * Close and restore focus right away. The native `close` event also restores
 * it (Escape goes through there), but it is queued as a task, so explicit
 * closes do not wait for it.
 */
function closeDialog() {
  if (!dialog?.open) return;
  dialog.close();
  restoreFocus();
}

function ensureDialog() {
  if (dialog) return;

  closeButton = el('button', {
    type: 'button',
    class: 'project-dialog-close',
    on: { click: closeDialog },
    html: icon('close'),
  });

  body = el('div', { class: 'project-dialog-body' });

  dialog = el(
    'dialog',
    {
      class: 'project-dialog',
      'aria-labelledby': 'projectDialogTitle',
      on: {
        // The content box fills the dialog, so a target of the <dialog> itself
        // means the backdrop. Both ends of the press must land there: selecting
        // text and releasing outside the panel must not close it.
        pointerdown: (event) => {
          pressedOnBackdrop = event.target === dialog;
        },
        click: (event) => {
          if (pressedOnBackdrop && event.target === dialog) closeDialog();
          pressedOnBackdrop = false;
        },
        close: restoreFocus,
      },
    },
    [el('div', { class: 'project-dialog-inner' }, [closeButton, body])]
  );

  document.body.append(dialog);
}

function createSection(titleKey, content) {
  if (!content) return null;
  return el('section', { class: 'project-dialog-section' }, [
    el('h4', { class: 'project-dialog-heading', text: t(titleKey) }),
    content,
  ]);
}

function createHighlights(project, lang) {
  const items = localized(project.highlights, lang);
  if (!Array.isArray(items) || items.length === 0) return null;

  return el(
    'ul',
    { class: 'card-highlights' },
    items.map((item) => el('li', { text: item }))
  );
}

function createStack(project) {
  const stack = project.stack ?? [];
  if (stack.length === 0) return null;

  return el(
    'div',
    { class: 'card-tags' },
    stack.map((technology) => el('span', { class: 'pill', text: technology }))
  );
}

/**
 * @param {object}       project entry from `js/data/projects.js`
 * @param {string}       lang    current language code
 * @param {HTMLElement=} trigger element that receives focus again on close
 */
export function openProjectDialog(project, lang, trigger) {
  ensureDialog();

  closeButton.setAttribute('aria-label', t('dialogClose'));
  clear(body);

  const links = createLinks(project);

  body.append(
    ...[
      createCover(project, { lazy: false }),
      el('div', { class: 'project-dialog-content' }, [
        createMeta(project),
        el('h3', {
          class: 'project-dialog-title',
          id: 'projectDialogTitle',
          text: localized(project.title, lang),
        }),
        el('p', { class: 'card-kicker', text: localized(project.kicker, lang) }),
        el('p', { class: 'project-dialog-desc', text: localized(project.summary, lang) }),
        createSection('dialogHighlights', createHighlights(project, lang)),
        createSection('dialogStack', createStack(project)),
        links.length > 0 ? el('div', { class: 'card-actions' }, links) : null,
      ]),
    ].filter(Boolean)
  );

  returnFocusTo = trigger ?? null;
  dialog.showModal();
  body.scrollTop = 0;
  dialog.querySelector('.project-dialog-inner').scrollTop = 0;
  closeButton.focus();
}

/** Close the dialog if it is open (used when the grid re-renders). */
export function closeProjectDialog() {
  closeDialog();
}
