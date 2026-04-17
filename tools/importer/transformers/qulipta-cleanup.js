/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Qulipta site cleanup.
 * Selectors from captured DOM of https://www.qulipta.com/
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove modals, overlays, and interactive widgets that block parsing
    WebImporter.DOMUtils.remove(element, [
      '.abbv-modal',
      '.abbv-dimmer',
      '.abbv-switch',
      '.qulipta-switch-mobile',
    ]);
  }
  if (hookName === H.after) {
    // Remove non-authorable site chrome: header, footer, nav, social links
    WebImporter.DOMUtils.remove(element, [
      'header.abbv-header-v2',
      '.abbv-sticky-anchor',
      '.qulipta-header-text-col',
      '.qulipta-header-social-menu',
      'footer.abbv-footer',
      '.qulipta-footer-social-menu',
      '.footer-us-only',
      '.abbv-inline-miscisi',
      'noscript',
      'link',
      'iframe',
    ]);
    // Remove hidden/migraine-mode learn-more section
    const hiddenBg = element.querySelector('.abbv-background-container.redesign.learnmore.abbv-hide');
    if (hiddenBg) hiddenBg.remove();
    // Clean tracking attributes
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('data-track');
      el.removeAttribute('onclick');
    });
  }
}
