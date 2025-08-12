import { ComponentChild, render } from "preact";

export * from "preact";
export * from "./components";

// ========= PREACT TOOLS ===========

/**
 * Renders a Preact component to the document body.
 * is a wrapper for `render`
 * @param comp The component to render.
 */
export function renderToBody(comp: ComponentChild): void {
  render(comp, document.body);
}
