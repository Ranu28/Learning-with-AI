// Settings for the System Design website. The options are explained in tools/README.md.
const times = n => [...Array(n).keys()];

export default ({ line, dashes, dot, block }) => ({
  name: "System Design",
  area: "Design",
  summary: "Learn how the pieces of an application fit together and handle growth.",
  description: "Beginner notes on system design in simple language, with real incidents, diagrams, animations, short videos and small programs to run.",
  intro: "Learn how large apps are put together, one part at a time. The nine topics build on each other, and in the last one you design and run a small service yourself.",
  about: [
    "Each incident links to its source. The lessons are learning points written for these notes, not statements from the companies.",
    "The charts and the photo app use simulated or example numbers. They are not measurements from the companies mentioned.",
    "The programs were run with Node.js 24 on Windows. The results in the notes are what they printed."
  ],
  caseStudy: /^googles-short-links/,
  topics: {
    1: {
      short: "What is it?",
      art: line("M150 150H250 M350 90L450 60 M350 150H450 M350 210L450 240", 1, "dim") + block(30, 105, 120, 90, 0, "soft", 14) + block(250, 60, 100, 180, 3, "fill", 14) + times(3).map(i => block(450, 25 + i * 90, 120, 70, i + 5, "soft", 14)).join(""),
      watch: [["m8Icp_Cid5o", "System Design for Beginners Course", "freeCodeCamp.org, 85 minutes. A full beginner course if you prefer listening to reading."]]
    },
    2: {
      short: "One request",
      art: line("M50 210 C130 210 130 90 220 90 S310 210 390 210 S470 90 550 90", 0) + [[50, 210], [220, 90], [390, 210], [550, 90]].map(([x, y], i) => dot(x, y, 22, i * 3 + 2)).join(""),
      videos: [{ id: "journey-of-a-request", after: "step-by-step", poster: 46 }],
      watch: [["27r4Bzuj5NQ", "Everything You Need to Know About DNS", "ByteByteGo, 6 minutes. The first step of the journey in more detail."]]
    },
    3: {
      short: "Estimating",
      art: line("M20 270H580", 0, "dim") + [25, 45, 75, 115, 170, 235].map((h, i) => block(45 + i * 90, 270 - h, 60, h, i + 1, i === 5 ? "fill" : "soft", 8)).join(""),
      watch: [["UC5xf8FbdJc", "Back-Of-The-Envelope Estimation / Capacity Planning", "ByteByteGo, 9 minutes. More examples of quick sums."]]
    },
    4: {
      short: "More servers",
      art: line("M70 150H230 M290 150L440 55 M290 150H440 M290 150L440 245", 0, "dim") + dot(55, 150, 24, 1) + dot(260, 150, 34, 2) + times(3).map(i => block(440, 22 + i * 95, 130, 66, i + 3, "soft", 12) + dot(475, 55 + i * 95, 10, i + 6)).join(""),
      watch: [
        ["xpDnVSmNFX0", "System Design BASICS: Horizontal vs. Vertical Scaling", "Gaurav Sen, 8 minutes. Scaling up or out."],
        ["K0Ta65OqQkY", "What is LOAD BALANCING?", "Gaurav Sen, 14 minutes. Load balancing and hashing. A little more advanced."]
      ]
    },
    5: {
      short: "Caching",
      art: line("M80 110 C160 30 200 30 270 100 M270 190 C200 265 160 265 80 190", 0) + dashes("M340 150H470") + dot(60, 150, 26, 1) + block(250, 95, 100, 110, 2, "fill", 16) + times(3).map(i => block(470, 55 + i * 66, 110, 54, i + 3, "soft", 12)).join(""),
      videos: [{ id: "how-a-cache-helps", after: "hit-or-miss", poster: 31 }],
      watch: [
        ["dGAgxozNWFE", "Cache Systems Every Developer Should Know", "ByteByteGo, 6 minutes. The many places where caches are used."],
        ["RI9np1LWzqw", "What Is A CDN? How Does It Work?", "ByteByteGo, 4 minutes. A short introduction to CDNs."]
      ]
    },
    6: {
      short: "Databases",
      art: times(4).map(s => times(4).map(r => block(25 + s * 145, 45 + r * 56, 115, 42, s + r, s === 2 && r === 1 ? "fill" : "soft", 8)).join("")).join(""),
      watch: [["_1IKwnbscQU", "7 Must-know Strategies to Scale Your Database", "ByteByteGo, 9 minutes. Indexes, copies, sharding and more."]]
    },
    7: {
      short: "Copies",
      art: line("M185 150 L420 65 M185 150 L420 235", 0, "dim") + block(40, 95, 145, 110, 1, "fill", 16) + block(420, 15, 145, 100, 3, "fill", 16) + block(420, 185, 145, 100, 6, "soft", 16) + dot(300, 193, 13, 7),
      videos: [{ id: "when-copies-disagree", after: "the-delay-between-copies", poster: 23 }],
      watch: [["BHqjEjzAicA", "CAP Theorem Simplified", "ByteByteGo, 6 minutes. The choice between consistency and availability."]]
    },
    8: {
      short: "Queues, failure",
      art: times(8).map(i => dot(45 + i * 47, 150, 17, i)).join("") + block(430, 90, 140, 120, 9, "soft", 16) + line("M465 152l25 26 48-58", 11) + line("M20 105H400 M20 195H400", 0, "dim"),
      videos: [{ id: "why-a-queue-helps", after: "a-queue-absorbs-a-rush", poster: 34 }],
      watch: [["oUJbuFMyBDk", "What is a MESSAGE QUEUE and Where is it used?", "Gaurav Sen, 10 minutes. An introduction to message queues."]]
    },
    9: {
      short: "Full example",
      art: block(20, 45, 560, 50, 0, "soft", 25) + line("M300 115V180 M275 158L300 183L325 158", 3) + block(215, 205, 170, 50, 5, "fill", 25),
      watch: [
        ["i7twT3x5yv8", "System Design Interview: A Step-By-Step Guide", "ByteByteGo, 10 minutes. A similar list of steps, as used in job interviews."],
        ["fMZMm_0ZhK4", "System Design: Design a service like TinyUrl", "Tushar Roy, 24 minutes. The same exercise in more depth."]
      ]
    }
  }
});
