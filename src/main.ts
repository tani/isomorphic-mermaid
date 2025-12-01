import { createHTMLWindow } from "svgdom";
import mermaid from "mermaid";
import type { MermaidConfig } from "mermaid";
import createDOMPurify from "dompurify";
import type { WindowLike } from "dompurify";
import { JSDOM } from "jsdom";

const _window = new JSDOM("").window as unknown as WindowLike;
const DOMPurify = createDOMPurify(_window);
Object.assign(createDOMPurify, DOMPurify);

const svgWindow = createHTMLWindow();
Object.assign(globalThis, { window: svgWindow, document: svgWindow.document });

const initialize = (config: Partial<MermaidConfig>) => (
  mermaid.initialize({
    htmlLabels: false,
    flowchart: {
      htmlLabels: false,
    },
    startOnLoad: false,
    securityLevel: "strict",
    ...config,
  })
);

export default { ...mermaid, initialize } as typeof mermaid;

