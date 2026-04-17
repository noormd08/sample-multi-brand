/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-quiz. Base: tabs.
 * Source: https://www.qulipta.com/
 * Selectors from captured DOM: .abbv-info-tree.infotree-home
 * Maps quiz options to tab labels and answer content to tab panels.
 */
export default function parse(element, { document }) {
  // Tabs block: each row = [tab label, tab content]
  const cells = [];

  // Get all quiz option buttons (tab labels)
  const options = element.querySelectorAll('.multistep-qPoll-option');
  // Get all result panels (tab content)
  const results = element.querySelectorAll('.multistep-qPoll-results .abbv-rich-text');

  options.forEach((option, i) => {
    const label = option.textContent.trim();
    const contentDiv = document.createElement('div');

    if (results[i]) {
      // Get the answer link from the result panel
      const answerLink = results[i].querySelector('a');
      if (answerLink) {
        contentDiv.append(answerLink);
      } else {
        // Fallback: get all content from the result
        const paragraphs = results[i].querySelectorAll('p:not(.infotree__answer)');
        paragraphs.forEach((p) => contentDiv.append(p));
      }
    }

    cells.push([label, contentDiv]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-quiz', cells });
  element.replaceWith(block);
}
