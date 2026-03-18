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
virtualConsole.on("log", (msg) => {
  console.log("LOG:", msg);
});

const dom = new JSDOM(html, {
  url: "file:///D:/taratv/mobileview.html",
  runScripts: "dangerously",
  resources: "usable",
  virtualConsole,
  userAgent: "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.127 Mobile Safari/537.36"
});

setTimeout(() => {
    // Check if body loaded class is there
    console.log("Body classes:", dom.window.document.body.className);
    console.log("Slider Container exists?", !!dom.window.document.getElementById('slider-container'));
}, 2000);
