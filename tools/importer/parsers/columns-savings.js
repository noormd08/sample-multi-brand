/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-savings. Base: columns.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-container.qulipta-savings-card
 */
export default function parse(element, { document }) {
  // Columns block: 1 row, 2 columns: text (heading + desc + CTA + disclaimer) | image
  const cells = [];

  // Column 1: Text content (heading, description, CTA, eligibility)
  const textDiv = document.createElement('div');
  const heading = element.querySelector('.qulipta-savings-card__text h2');
  if (heading) textDiv.append(heading);
  const description = element.querySelector('.qulipta-savings-card__text p');
  if (description) textDiv.append(description);
  const cta = element.querySelector('a.abbv-button-secondary, a.cta-secondary');
  if (cta) textDiv.append(cta);
  const eligibility = element.querySelector('.qulipta-savings-card__eligibility p');
  if (eligibility) textDiv.append(eligibility);

  // Column 2: Savings card image
  const image = element.querySelector('.qulipta-savings-card__card img, .abbv-image-content-container-v2 img');

  cells.push([textDiv, image || '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-savings', cells });
  element.replaceWith(block);
}
