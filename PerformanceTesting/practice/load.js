// load.js: the busiest hour of a normal day
import visit from "./visitor.js";

export const options = {
  stages: [
    { duration: "30s", target: 60 }, // ramp-up: from 0 to 60 users
    { duration: "2m", target: 60 },  // steady: stay at 60
    { duration: "10s", target: 0 },  // ramp-down
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],                    // less than 1% errors
    checks: ["rate>0.99"],                             // more than 99% right pages
    "http_req_duration{name:Search}": ["p(95)<500"],   // 95% of searches within 500 ms
    "http_req_duration{name:Product}": ["p(95)<200"],  // 95% of product pages within 200 ms
  },
};

export default visit;
