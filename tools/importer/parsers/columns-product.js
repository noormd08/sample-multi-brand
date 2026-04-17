/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-product. Base: columns.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-container.qulipta-home-clinical
 */
export default function parse(element, { document }) {
  // Columns block: 1 row, 2 columns: image | text + heading + CTA
  const cells = [];

  // Column 1: Pill bottle image
  const image = element.querySelector('.image-bottle-home img, .abbv-image-content-container-v2 img');

  // Column 2: Heading + text + CTA
  const textDiv = document.createElement('div');
  const heading = element.querySelector('.qulipta-home-clinical__headline h2, h2');
  if (heading) textDiv.append(heading);
  const description = element.querySelector('.qulipta-home-clinical__text p, .qulipta-home-clinical__text');
  if (description) textDiv.append(description);
  const cta = element.querySelector('a.abbv-button-primary, a.cta-primary-flat');
  if (cta) textDiv.append(cta);

  cells.push([image || '', textDiv]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-product', cells });
  element.replaceWith(block);
}
