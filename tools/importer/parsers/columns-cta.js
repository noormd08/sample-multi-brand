/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-cta. Base: columns.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-container.callout.migraine-mode:not(.callout-temple)
 */
export default function parse(element, { document }) {
  // Columns block: 1 row, 2 columns: image | heading + text + CTA
  const cells = [];

  // Column 1: Conversation image
  const image = element.querySelector('.callout__image img, .abbv-image-content-container-v2 img');

  // Column 2: Heading + description + CTA
  const textDiv = document.createElement('div');
  const heading = element.querySelector('.abbv-rich-text h2');
  if (heading) textDiv.append(heading);
  const description = element.querySelector('.abbv-rich-text p');
  if (description) textDiv.append(description);
  const cta = element.querySelector('a.abbv-button-secondary, a.cta-secondary');
  if (cta) textDiv.append(cta);

  cells.push([image || '', textDiv]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-cta', cells });
  element.replaceWith(block);
}
