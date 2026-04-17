/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-pharma. Base: hero.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-background-container.hero-home
 */
export default function parse(element, { document }) {
  // Hero block: Row 1 = background image (optional), Row 2 = heading + subtext (single cell)
  const cells = [];

  // Row 1: Background image (may be img tag or picture element)
  const bgImage = element.querySelector('.abbv-background-container-display img, .abbv-background-container-display picture');
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Heading + subtext combined in single cell
  const contentDiv = document.createElement('div');
  const heading = element.querySelector('.hero-home-headline h1, .abbv-background-container-content h1');
  if (heading) contentDiv.append(heading);
  const subtext = element.querySelector('.abbv-background-container-content-block-display p, .abbv-background-container-content-block p');
  if (subtext) contentDiv.append(subtext);
  if (contentDiv.childNodes.length > 0) cells.push([contentDiv]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-pharma', cells });
  element.replaceWith(block);
}
