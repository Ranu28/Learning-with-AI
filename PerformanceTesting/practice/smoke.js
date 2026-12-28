// smoke.js: a quick look. Do the most important pages work?
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 2,
  duration: "1m",
  thresholds: {
    checks: ["rate==1"],              // every check must pass
    http_req_duration: ["p(95)<500"], // 95% of answers within 500 ms
  },
};

export default function () {
  const home = http.get("http://localhost:3000/");
  check(home, {
    "home: status is 200": (r) => r.status === 200,
    "home: shows the welcome text": (r) => r.body.includes("Welcome to the Tea Shop"),
  });
  sleep(1);

  const product = http.get("http://localhost:3000/products/17");
  check(product, {
    "product: status is 200": (r) => r.status === 200,
    "product: shows the right tea": (r) => r.body.includes("Ginger Tea 100 g"),
  });
  sleep(1);
}
