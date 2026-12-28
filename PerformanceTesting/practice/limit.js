// limit.js: how many visits per second can the shop handle?
// Start it like this: k6 run -e VISITS=20 limit.js
import visit from "./visitor.js";

export const options = {
  scenarios: {
    limit: {
      executor: "constant-arrival-rate",
      rate: __ENV.VISITS || 10, // new visits per second, also when the shop is slow
      duration: "1m",
      preAllocatedVUs: 400,     // enough pretend users, ready before the start
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    "http_req_duration{name:Home}": ["p(95)<500"],
    "http_req_duration{name:Search}": ["p(95)<500"],
    "http_req_duration{name:Product}": ["p(95)<500"],
  },
};

export default visit;
