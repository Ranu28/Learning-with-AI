export default ({ line, dot, block }) => ({
  name: "Security Testing",
  area: "Testing",
  summary: "Learn how to check whether a web app protects its users and data.",
  description: "Learn the basics of defensive web application security testing.",
  intro: "Check whether a web app protects people and their data. Start with a fictional library, then try a small offline test.",
  about: ["Eight beginner lessons with real examples, short videos, and questions to check your understanding."],
  topics: {
    1: {
      short: "Start here",
      art: line("M300 42L450 95V150Q450 230 300 265Q150 230 150 150V95Z") + line("M235 154L283 199L371 110", 2),
      videos: [{ id: "what-to-protect", after: "the-simple-idea", poster: 18 }],
    },
    2: { short: "Scope", art: line("M155 64H445V236H155Z") + dot(250, 150, 21, 1) + dot(350, 150, 21, 2) + dot(505, 150, 21, 3, "dim") },
    3: {
      short: "Web requests",
      art: block(65, 96, 120, 108) + block(415, 96, 120, 108, 1, "soft") + line("M210 125H385L363 104M390 175H215L237 196", 2),
      watch: [["NDJN-u1w4hQ", "How HTTPS Works: Encryption, TLS, Certificates and the Padlock", "Bytes Explained. See what a protected connection does and does not do."]],
    },
    4: {
      short: "Permissions",
      art: dot(108, 150, 23) + line("M142 150H450", 1) + block(205, 85, 65, 130, 2, "soft") + block(332, 85, 65, 130, 3, "soft") + dot(500, 150, 25, 4),
      videos: [{ id: "identity-or-permission", after: "two-separate-decisions", poster: 22 }],
    },
    5: { short: "Data rules", art: dot(130, 90, 22) + dot(130, 150, 22, 1) + dot(130, 210, 22, 2) + line("M220 65H420L365 155V212L275 245V155Z", 3) + dot(500, 150, 24, 4) },
    6: { short: "Plan tests", art: block(170, 45, 260, 210, 0, "soft") + line("M207 102l14 13 25-30m-39 65 14 13 25-30m-39 65 14 13 25-30", 1) + line("M271 105H385M271 153H385M271 201H385", 2, "dim") },
    7: { short: "Findings", art: line("M180 45H365L420 100V255H180ZM365 45V100H420", 0) + line("M224 133H375M224 170H375M224 207H326", 2) },
    8: {
      short: "Retest",
      art: line("M426 110A135 90 0 1 0 420 200M426 110L421 65M426 110L381 103") + line("M240 153L282 193L363 99", 2),
      videos: [{ id: "retest-both-sides", after: "retest-both-sides", poster: 24 }],
    },
  },
});
