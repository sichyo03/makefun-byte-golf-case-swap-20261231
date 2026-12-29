const f = require("fs");
const n = f.readdirSync("/input")[0];
const d = f.readFileSync("/input/" + n);
d.forEach((b, i) => {
  if ((b | 32) > 96 && (b | 32) < 123) d[i] ^= 32;
});
f.writeFileSync("/output/" + n.replace(".in", ".out"), d);
