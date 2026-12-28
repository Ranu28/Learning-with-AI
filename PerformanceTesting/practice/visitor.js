// visitor.js: one visit to the shop, like a real customer
import http from "k6/http";
import { check, sleep } from "k6";

const SHOP = "http://localhost:3000";
const TEAS = ["black", "cardamom", "cinnamon", "ginger", "green", "jasmine", "lemon", "mint", "silver", "white"];

const dice = (sides) => Math.floor(Math.random() * sides); // dice(10) gives 0, 1, 2 ... or 9
const think = () => sleep(0.5 + Math.random());            // 0.5 to 1.5 seconds

export default function visit() {
  // 1. Everyone opens the home page
  const home = http.get(`${SHOP}/`, { tags: { name: "Home" } });
  check(home, { "home page is right": (r) => r.status === 200 && r.body.includes("Welcome") });
  think();

  // 2. Everyone searches, each time for another tea
  const tea = TEAS[dice(10)];
  const search = http.get(`${SHOP}/search?q=${tea}`, { tags: { name: "Search" } });
  const found = check(search, { "search finds 5 teas": (r) => r.status === 200 && r.body.includes("5 teas found") });
  think();
  if (!found) return; // no result, so the visitor leaves

  // 3. Everyone clicks one of the 5 teas that the search found
  const link = search.html("#results a").eq(dice(5)).attr("href"); // for example /products/17
  const product = http.get(SHOP + link, { tags: { name: "Product" } });
  check(product, { "product page shows a price": (r) => r.status === 200 && r.body.includes("Price: Rs.") });
  think();

  // 4. Only 3 of 10 visitors put the tea in the cart
  if (dice(10) >= 3) return;
  const cart = http.post(`${SHOP}/cart`, { product: link.split("/")[2] }, { tags: { name: "Cart" } });
  check(cart, { "tea is in the cart": (r) => r.status === 200 && r.body.includes("Your cart") });
  think();

  // 5. Only 1 of 3 people with a cart pays
  if (dice(3) >= 1) return;
  const pay = http.post(`${SHOP}/pay`, null, { tags: { name: "Pay" } });
  check(pay, { "order is accepted": (r) => r.status === 200 && r.body.includes("Thank you") });
  think();
}
