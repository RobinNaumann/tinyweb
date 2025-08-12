import { button, div, h3, Icon, renderToBody } from "./tinyweb/tinyweb.js";

function App({}) {
  return div(
    { class: "column padded" },
    h3({ class: "hello" }, "Hello from tinyweb"),
    button(
      {
        class: "row",
        onclick: () => window.open("https://github.com/RobinNaumann/tinyweb"),
      },
      Icon({ name: "book" }),
      "open the docs"
    )
  );
}

renderToBody(App({}));
