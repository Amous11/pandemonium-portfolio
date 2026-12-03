/* eslint-env node */
import { PassThrough } from "node:stream";
import { text } from "node:stream/consumers";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export { link, mail } from "./utils/globals.jsx";

export function renderPage(path) {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={path}>
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          pipe(output);
          resolve(text(output));
        },
        onError: reject,
      },
    );
  });
}
