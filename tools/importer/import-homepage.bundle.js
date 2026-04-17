var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-pharma.js
  function parse(element, { document }) {
    const cells = [];
    const bgImage = element.querySelector(".abbv-background-container-display img, .abbv-background-container-display picture");
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentDiv = document.createElement("div");
    const heading = element.querySelector(".hero-home-headline h1, .abbv-background-container-content h1");
    if (heading) contentDiv.append(heading);
    const subtext = element.querySelector(".abbv-background-container-content-block-display p, .abbv-background-container-content-block p");
    if (subtext) contentDiv.append(subtext);
    if (contentDiv.childNodes.length > 0) cells.push([contentDiv]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-pharma", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-product.js
  function parse2(element, { document }) {
    const cells = [];
    const image = element.querySelector(".image-bottle-home img, .abbv-image-content-container-v2 img");
    const textDiv = document.createElement("div");
    const heading = element.querySelector(".qulipta-home-clinical__headline h2, h2");
    if (heading) textDiv.append(heading);
    const description = element.querySelector(".qulipta-home-clinical__text p, .qulipta-home-clinical__text");
    if (description) textDiv.append(description);
    const cta = element.querySelector("a.abbv-button-primary, a.cta-primary-flat");
    if (cta) textDiv.append(cta);
    cells.push([image || "", textDiv]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-product", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-callout.js
  function parse3(element, { document }) {
    const cells = [];
    const image = element.querySelector(".abbv-image-content-container-v2 img");
    const textDiv = document.createElement("div");
    const heading = element.querySelector(".callout-temple-block h2, .abbv-rich-text.redesign h2");
    if (heading) textDiv.append(heading);
    const subheading = element.querySelector(".callout-temple-block .h4, .abbv-rich-text.redesign p");
    if (subheading) textDiv.append(subheading);
    const cta = element.querySelector(".callout-temple-block a.abbv-button-primary, .callout-temple-block a.cta-primary-flat");
    if (cta) textDiv.append(cta);
    cells.push([image || "", textDiv]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-callout", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-quiz.js
  function parse4(element, { document }) {
    const cells = [];
    const options = element.querySelectorAll(".multistep-qPoll-option");
    const results = element.querySelectorAll(".multistep-qPoll-results .abbv-rich-text");
    options.forEach((option, i) => {
      const label = option.textContent.trim();
      const contentDiv = document.createElement("div");
      if (results[i]) {
        const answerLink = results[i].querySelector("a");
        if (answerLink) {
          contentDiv.append(answerLink);
        } else {
          const paragraphs = results[i].querySelectorAll("p:not(.infotree__answer)");
          paragraphs.forEach((p) => contentDiv.append(p));
        }
      }
      cells.push([label, contentDiv]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-quiz", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-savings.js
  function parse5(element, { document }) {
    const cells = [];
    const textDiv = document.createElement("div");
    const heading = element.querySelector(".qulipta-savings-card__text h2");
    if (heading) textDiv.append(heading);
    const description = element.querySelector(".qulipta-savings-card__text p");
    if (description) textDiv.append(description);
    const cta = element.querySelector("a.abbv-button-secondary, a.cta-secondary");
    if (cta) textDiv.append(cta);
    const eligibility = element.querySelector(".qulipta-savings-card__eligibility p");
    if (eligibility) textDiv.append(eligibility);
    const image = element.querySelector(".qulipta-savings-card__card img, .abbv-image-content-container-v2 img");
    cells.push([textDiv, image || ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-savings", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-cta.js
  function parse6(element, { document }) {
    const cells = [];
    const image = element.querySelector(".callout__image img, .abbv-image-content-container-v2 img");
    const textDiv = document.createElement("div");
    const heading = element.querySelector(".abbv-rich-text h2");
    if (heading) textDiv.append(heading);
    const description = element.querySelector(".abbv-rich-text p");
    if (description) textDiv.append(description);
    const cta = element.querySelector("a.abbv-button-secondary, a.cta-secondary");
    if (cta) textDiv.append(cta);
    cells.push([image || "", textDiv]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/quote-testimonial.js
  function parse7(element, { document }) {
    const cells = [];
    const quoteDiv = document.createElement("div");
    const quoteText = element.querySelector(".abbv-container.quote h3");
    if (quoteText) quoteDiv.append(quoteText);
    const footnote = element.querySelector(".abbv-container.quote .footnote");
    if (footnote) quoteDiv.append(footnote);
    const patientImage = element.querySelector(".quote--image img");
    if (patientImage) quoteDiv.append(patientImage);
    const disclaimer = element.querySelector(".quote--disclaimer p");
    if (disclaimer) quoteDiv.append(disclaimer);
    const cta = element.querySelector("a.abbv-button-primary, a.cta-primary-flat");
    if (cta) quoteDiv.append(cta);
    cells.push([quoteDiv]);
    const attribution = element.querySelector(".quote--attribution");
    if (attribution) {
      cells.push([attribution]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "quote-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/qulipta-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [
        ".abbv-modal",
        ".abbv-dimmer",
        ".abbv-switch",
        ".qulipta-switch-mobile"
      ]);
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        "header.abbv-header-v2",
        ".abbv-sticky-anchor",
        ".qulipta-header-text-col",
        ".qulipta-header-social-menu",
        "footer.abbv-footer",
        ".qulipta-footer-social-menu",
        ".footer-us-only",
        ".abbv-inline-miscisi",
        "noscript",
        "link",
        "iframe"
      ]);
      const hiddenBg = element.querySelector(".abbv-background-container.redesign.learnmore.abbv-hide");
      if (hiddenBg) hiddenBg.remove();
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("data-track");
        el.removeAttribute("onclick");
      });
    }
  }

  // tools/importer/transformers/qulipta-sections.js
  var H2 = { after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const { document } = element.ownerDocument ? { document: element.ownerDocument } : { document };
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const reversedSections = [...sections].reverse();
      reversedSections.forEach((section) => {
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selectors) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) return;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metaBlock);
        }
        if (section.id !== sections[0].id) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      });
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-pharma": parse,
    "columns-product": parse2,
    "columns-callout": parse3,
    "tabs-quiz": parse4,
    "columns-savings": parse5,
    "columns-cta": parse6,
    "quote-testimonial": parse7
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Qulipta homepage - pharmaceutical product landing page",
    urls: [
      "https://www.qulipta.com/"
    ],
    blocks: [
      {
        name: "hero-pharma",
        instances: [".abbv-background-container.hero-home"]
      },
      {
        name: "columns-product",
        instances: [".abbv-container.qulipta-home-clinical"]
      },
      {
        name: "columns-callout",
        instances: [".abbv-container.callout.callout-temple.container-gradient-full"]
      },
      {
        name: "tabs-quiz",
        instances: [".abbv-info-tree.infotree-home"]
      },
      {
        name: "columns-savings",
        instances: [".abbv-container.qulipta-savings-card"]
      },
      {
        name: "columns-cta",
        instances: [".abbv-container.callout.migraine-mode:not(.callout-temple)"]
      },
      {
        name: "quote-testimonial",
        instances: [".abbv-background-container.container-border.container-power.container-copy-image"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: ".abbv-background-container.hero-home",
        style: null,
        blocks: ["hero-pharma"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Product Introduction",
        selector: ".abbv-container.qulipta-home-clinical",
        style: null,
        blocks: ["columns-product"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Comparison Callout",
        selector: ".abbv-container.callout.callout-temple.container-gradient-full",
        style: "teal-gradient",
        blocks: ["columns-callout"],
        defaultContent: []
      },
      {
        id: "section-4",
        name: "Interactive Quiz",
        selector: ".abbv-info-tree.infotree-home",
        style: null,
        blocks: ["tabs-quiz"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Savings Card",
        selector: ".abbv-container.qulipta-savings-card",
        style: null,
        blocks: ["columns-savings"],
        defaultContent: []
      },
      {
        id: "section-6",
        name: "Find a Doctor Callout",
        selector: ".abbv-container.callout.migraine-mode:not(.callout-temple)",
        style: null,
        blocks: ["columns-cta"],
        defaultContent: []
      },
      {
        id: "section-7",
        name: "Patient Testimonial",
        selector: ".abbv-background-container.container-border.container-power",
        style: "light-bordered",
        blocks: ["quote-testimonial"],
        defaultContent: []
      },
      {
        id: "section-8",
        name: "Important Safety Information",
        selector: ".abbv-inline-safety",
        style: null,
        blocks: [],
        defaultContent: [".atogepent-dtc-isi"]
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
