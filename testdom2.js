const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('d:\\taratv\\mobileview.html', 'utf8');

const virtualConsole = new jsdom.VirtualConsole();

virtualConsole.on("error", (err) => {
  console.log("JSDOM UI Error:", err);
});
virtualConsole.on("jsdomError", (err) => {
  console.log("JSDOM System Error:", err);
});

const dom = new JSDOM(html, {
  url: "file:///d:/taratv/mobileview.html",
  runScripts: "dangerously",
  resources: "usable",
  virtualConsole
});
setTimeout(() => {
    // Let async scripts load
}, 2000);
