/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroPharmaParser from './parsers/hero-pharma.js';
import columnsProductParser from './parsers/columns-product.js';
import columnsCalloutParser from './parsers/columns-callout.js';
import tabsQuizParser from './parsers/tabs-quiz.js';
import columnsSavingsParser from './parsers/columns-savings.js';
import columnsCtaParser from './parsers/columns-cta.js';
import quoteTestimonialParser from './parsers/quote-testimonial.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/qulipta-cleanup.js';
import sectionsTransformer from './transformers/qulipta-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-pharma': heroPharmaParser,
  'columns-product': columnsProductParser,
  'columns-callout': columnsCalloutParser,
  'tabs-quiz': tabsQuizParser,
  'columns-savings': columnsSavingsParser,
  'columns-cta': columnsCtaParser,
  'quote-testimonial': quoteTestimonialParser,
};

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Qulipta homepage - pharmaceutical product landing page',
  urls: [
    'https://www.qulipta.com/',
  ],
  blocks: [
    {
      name: 'hero-pharma',
      instances: ['.abbv-background-container.hero-home'],
    },
    {
      name: 'columns-product',
      instances: ['.abbv-container.qulipta-home-clinical'],
    },
    {
      name: 'columns-callout',
      instances: ['.abbv-container.callout.callout-temple.container-gradient-full'],
    },
    {
      name: 'tabs-quiz',
      instances: ['.abbv-info-tree.infotree-home'],
    },
    {
      name: 'columns-savings',
      instances: ['.abbv-container.qulipta-savings-card'],
    },
    {
      name: 'columns-cta',
      instances: ['.abbv-container.callout.migraine-mode:not(.callout-temple)'],
    },
    {
      name: 'quote-testimonial',
      instances: ['.abbv-background-container.container-border.container-power.container-copy-image'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero',
      selector: '.abbv-background-container.hero-home',
      style: null,
      blocks: ['hero-pharma'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Product Introduction',
      selector: '.abbv-container.qulipta-home-clinical',
      style: null,
      blocks: ['columns-product'],
      defaultContent: [],
    },
    {
      id: 'section-3',
      name: 'Comparison Callout',
      selector: '.abbv-container.callout.callout-temple.container-gradient-full',
      style: 'teal-gradient',
      blocks: ['columns-callout'],
      defaultContent: [],
    },
    {
      id: 'section-4',
      name: 'Interactive Quiz',
      selector: '.abbv-info-tree.infotree-home',
      style: null,
      blocks: ['tabs-quiz'],
      defaultContent: [],
    },
    {
      id: 'section-5',
      name: 'Savings Card',
      selector: '.abbv-container.qulipta-savings-card',
      style: null,
      blocks: ['columns-savings'],
      defaultContent: [],
    },
    {
      id: 'section-6',
      name: 'Find a Doctor Callout',
      selector: '.abbv-container.callout.migraine-mode:not(.callout-temple)',
      style: null,
      blocks: ['columns-cta'],
      defaultContent: [],
    },
    {
      id: 'section-7',
      name: 'Patient Testimonial',
      selector: '.abbv-background-container.container-border.container-power',
      style: 'light-bordered',
      blocks: ['quote-testimonial'],
      defaultContent: [],
    },
    {
      id: 'section-8',
      name: 'Important Safety Information',
      selector: '.abbv-inline-safety',
      style: null,
      blocks: [],
      defaultContent: ['.atogepent-dtc-isi'],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform transformers
    executeTransformers('beforeTransform', main, payload);

    // 2. Find and parse blocks
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name}:`, e);
        }
      }
    });

    // 3. Execute afterTransform transformers (cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 4. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 5. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index'
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
