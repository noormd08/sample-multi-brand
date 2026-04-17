/* eslint-disable */
/* global WebImporter */
/**
 * Parser for quote-testimonial. Base: quote.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-background-container.container-border.container-power.container-copy-image
 * Quote block: Row 1 = quote text, Row 2 = attribution
 */
export default function parse(element, { document }) {
  // Quote block: Row 1 = quote text + disclaimer + image + CTA, Row 2 = attribution
  const cells = [];

  // Row 1: Quote text with supporting content
  const quoteDiv = document.createElement('div');
  const quoteText = element.querySelector('.abbv-container.quote h3');
  if (quoteText) quoteDiv.append(quoteText);
  const footnote = element.querySelector('.abbv-container.quote .footnote');
  if (footnote) quoteDiv.append(footnote);
  const patientImage = element.querySelector('.quote--image img');
  if (patientImage) quoteDiv.append(patientImage);
  const disclaimer = element.querySelector('.quote--disclaimer p');
  if (disclaimer) quoteDiv.append(disclaimer);
  const cta = element.querySelector('a.abbv-button-primary, a.cta-primary-flat');
  if (cta) quoteDiv.append(cta);
  cells.push([quoteDiv]);

  // Row 2: Attribution (name + role)
  const attribution = element.querySelector('.quote--attribution');
  if (attribution) {
    cells.push([attribution]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'quote-testimonial', cells });
  element.replaceWith(block);
}
