// A small tea shop to practise on. It runs only on your own computer.
//
//   node shop.js             the normal shop
//   node shop.js --problem   product pages show an error message (topic 11)
//   node shop.js --index     the slow search is repaired (topic 15)
//
// Then open http://localhost:3000 in your browser. Press Ctrl+C to stop the shop.
const http = require("http");

const PORT = 3000;
const PROBLEM = process.argv.includes("--problem");
const INDEX = process.argv.includes("--index");
const pause = milliseconds => new Promise(done => setTimeout(done, milliseconds));

// 50 products: 10 kinds of tea in 5 sizes
const KINDS = ["Black", "Cardamom", "Cinnamon", "Ginger", "Green", "Jasmine", "Lemon", "Mint", "Silver", "White"];
const SIZES = [50, 100, 250, 500, 1000];
const products = KINDS.flatMap((kind, k) => SIZES.map(grams => ({ name: `${kind} Tea ${grams} g`, price: grams * (4 + k % 3) })));

// ---- The pretend database ----
// It has 10 connections, and each question keeps one of them busy for a while.
// When all 10 are busy, the next question waits in a queue for up to 5 seconds.
// The database does not really work, it only waits. So the result is almost the same on every computer.
const CONNECTIONS = 10;
const LONGEST_WAIT = 5000;
const SEARCH_TIME = INDEX ? 25 : 250; // without an index, a search reads the whole table
const SHORT_TIME = 25;
const queue = [];
let busy = 0;

async function askDatabase(milliseconds) {
  if (busy < CONNECTIONS) busy++;
  else await new Promise((start, giveUp) => {
    const place = { start: () => { clearTimeout(timer); start(); } };
    const timer = setTimeout(() => { queue.splice(queue.indexOf(place), 1); giveUp(new Error("too busy")); }, LONGEST_WAIT);
    queue.push(place);
  });
  await pause(milliseconds);
  if (queue.length) queue.shift().start(); else busy--;
}

// ---- The pages ----
const html = (title, body) => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${title} | Tea Shop</title><link rel="icon" href="data:,">
<style>body{max-width:40rem;margin:3rem auto;padding:0 1rem;font:1.1rem/1.6 system-ui;background:#f8f5ed;color:#1e2924}a{color:#235940}input,button{font:inherit;padding:.3rem .8rem}button{background:#235940;color:#fff;border:0;border-radius:.3rem}</style></head>
<body><p><a href="/">Tea Shop</a></p><h1>${title}</h1>${body}</body>
</html>`;
const productLink = id => `<li><a href="/products/${id}">${products[id - 1].name}</a></li>`;

async function answer(request) {
  const url = new URL(request.url, "http://localhost");
  const page = `${request.method} ${url.pathname}`;

  if (page === "GET /") {
    return [200, html("Welcome to the Tea Shop", `<form action="/search"><input name="q" placeholder="ginger" aria-label="Search for a tea"> <button>Search</button></form><h2>Popular today</h2><ul>${[17, 22, 38].map(productLink).join("")}</ul>`)];
  }

  if (page === "GET /search") {
    await askDatabase(SEARCH_TIME);
    const word = (url.searchParams.get("q") || "").toLowerCase();
    const found = products.map((p, i) => i + 1).filter(id => products[id - 1].name.toLowerCase().includes(word));
    return [200, html(`${found.length} teas found`, `<ul id="results">${found.map(productLink).join("")}</ul>`)];
  }

  if (/^GET \/products\/\d+$/.test(page)) {
    if (PROBLEM) return [200, html("Sorry", "<p>Something went wrong. Please try again later.</p>")];
    const id = Number(url.pathname.split("/")[2]), product = products[id - 1];
    await askDatabase(SHORT_TIME);
    if (!product) return [404, html("We do not have this tea", "")];
    return [200, html(product.name, `<p>Price: Rs. ${product.price}</p><form action="/cart" method="post"><input type="hidden" name="product" value="${id}"><button>Add to cart</button></form>`)];
  }

  if (page === "POST /cart") {
    let body = "";
    for await (const piece of request) body += piece;
    const product = products[Number(new URLSearchParams(body).get("product")) - 1];
    if (!product) return [400, html("Choose a tea first", "")];
    await askDatabase(SHORT_TIME);
    return [200, html("Your cart", `<p>${product.name}</p><form action="/pay" method="post"><button>Pay</button></form>`)];
  }

  if (page === "POST /pay") {
    await pause(300); // the bank answers after 0.3 seconds
    await askDatabase(SHORT_TIME);
    return [200, html("Thank you for your order", "<p>Your tea is on its way.</p>")];
  }

  return [404, html("Page not found", "")];
}

let requests = 0;
http.createServer(async (request, response) => {
  requests++;
  const [status, body] = await answer(request).catch(() => [503, html("The shop is too busy", "<p>Please try again later.</p>")]);
  response.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  response.end(body);
}).on("error", error => {
  console.log(error.code === "EADDRINUSE" ? "The shop is already open in another terminal. Use that one, or stop it first with Ctrl+C." : error.message);
  process.exit(1);
}).listen(PORT, "127.0.0.1", () => {
  console.log(`The tea shop is open: http://localhost:${PORT}   (Ctrl+C to stop)`);
  if (PROBLEM) console.log("Started with a problem on the product pages");
  if (INDEX) console.log("Started with an index for the search");
});

// ---- The monitor: one line every 5 seconds while visitors are in the shop ----
let looks = 0, busyTotal = 0, longestQueue = 0;
setInterval(() => { looks++; busyTotal += busy; longestQueue = Math.max(longestQueue, queue.length); }, 50);
setInterval(() => {
  if (requests) console.log(`${new Date().toTimeString().slice(0, 8)}   ${String(Math.round(requests / 5)).padStart(4)} requests per second   database: ${(busyTotal / looks).toFixed(1).padStart(4)} of ${CONNECTIONS} busy   longest queue: ${longestQueue}`);
  requests = looks = busyTotal = longestQueue = 0;
}, 5000);
