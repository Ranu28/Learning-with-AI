function storyboard(rows) {
  return {
    draw(beat, progress) {
      const [label, first, second, colour] = rows[beat];
      const a = ez(progress * 3);
      H(label, 640, 177, { z: 49, col: INK, a: "center" });
      L([[484, 345], [796, 345]], LINE, 6);
      D(mix(484, 796, a), 345, 13, YEL);
      for (const [x, text, fill] of [[84, first, INK], [796, second, colour]]) {
        R(x, 278, 400, 134, fill, 22);
        T(text, x + 200, 345, { z: 31, w: 700, col: "#fff", a: "center", b: "middle" });
      }
      rows.forEach((_, i) => D(500 + i * 40, 506, i === beat ? 9 : 5, i === beat ? INK : MUTE));
    },
  };
}

V["what-to-protect"] = storyboard([
  ["A library visit", "Reader", "Borrow a book", LEAF],
  ["Does the feature work?", "Book requested", "Book received", LEAF],
  ["What should stay private?", "Borrowing history", "Your account only", INK],
  ["Keep data private", "Different reader", "No private record", RED],
  ["Keep data correct", "Library staff", "Correct due date", LEAF],
  ["Keep service usable", "Backup copy", "Restore records", LEAF],
  ["Write a rule", "Who may see it?", "Who may change it?", INK],
  ["Test the protection", "One clear rule", "One clear result", LEAF],
]);

V["identity-or-permission"] = storyboard([
  ["A card is not an office key", "Reader's card", "Staff office", RED],
  ["Authentication", "Who are you?", "Identity checked", LEAF],
  ["Session", "Signed in", "Remember me", LEAF],
  ["Authorization", "What may you see?", "Permission checked", LEAF],
  ["Allowed case", "Record owner", "Show the history", LEAF],
  ["Denied case", "Different reader", "Keep history private", RED],
  ["Check both cases", "Sign-in works", "Permissions matter", INK],
  ["Two different questions", "Who are you?", "What may you do?", LEAF],
]);

V["retest-both-sides"] = storyboard([
  ["The door was repaired", "Staff office", "Retest the repair", INK],
  ["Check the denied case", "Reader's card", "Door stays shut", RED],
  ["Could it be stuck?", "Any card?", "Door stays shut", RED],
  ["Check the allowed case", "Staff card", "Door opens", LEAF],
  ["Save the outcomes", "Made-up accounts", "Actual test results", INK],
  ["Investigate a mismatch", "Expected result", "Observed result", INK],
  ["Keep the check", "Run it next time", "Catch a repeat", LEAF],
  ["A fix must do both", "Block disallowed use", "Allow normal use", LEAF],
]);
