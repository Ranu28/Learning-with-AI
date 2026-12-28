// Small SVG helpers for the topic drawings. The drawing area is 600 wide and 300 high.
// "order" sets when a shape appears. Looks: "fill" yellow, "soft" dark green, "dim" pale green line, or a colour such as "#FF7A5C" for a dot.
export const line = (d, order = 0, look = "") => `<path class="ln ${look}" pathLength="1" style="--i:${order}" d="${d}"/>`;
export const dashes = d => `<path class="dash" d="${d}"/>`;
export const dot = (x, y, r, order = 0, look = "fill") => `<circle class="pop${look[0] === "#" ? `" fill="${look}"` : ` ${look}"`} style="--i:${order}" cx="${x}" cy="${y}" r="${r}"/>`;
export const block = (x, y, w, h, order = 0, look = "fill", r = 8) => `<rect class="pop ${look}" style="--i:${order}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
export const times = n => [...Array(n).keys()];
export const drawing = shapes => `<svg class="art" viewBox="0 0 600 300" aria-hidden="true">${shapes}</svg>`;
