const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('mobileview.html', 'utf8');

const virtualConsole = new jsdom.VirtualConsole();

virtualConsole.on("error", (err) => {
  console.log("JSDOM Error:", err);
});
virtualConsole.on("jsdomError", (err) => {
  console.log("JSDOM System Error:", err);
});

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  virtualConsole
});
