/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-callout. Base: columns.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-container.callout.callout-temple.container-gradient-full
 */
export default function parse(element, { document }) {
  // Columns block: 1 row, 2 columns: image | heading + subheading + CTA
  const cells = [];

  // Column 1: Person image
  const image = element.querySelector('.abbv-image-content-container-v2 img');

  // Column 2: Heading + subheading + CTA
  const textDiv = document.createElement('div');
  const heading = element.querySelector('.callout-temple-block h2, .abbv-rich-text.redesign h2');
  if (heading) textDiv.append(heading);
  const subheading = element.querySelector('.callout-temple-block .h4, .abbv-rich-text.redesign p');
  if (subheading) textDiv.append(subheading);
  const cta = element.querySelector('.callout-temple-block a.abbv-button-primary, .callout-temple-block a.cta-primary-flat');
  if (cta) textDiv.append(cta);

  cells.push([image || '', textDiv]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-callout', cells });
  element.replaceWith(block);
}
