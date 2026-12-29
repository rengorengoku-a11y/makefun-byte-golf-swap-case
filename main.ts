import fs from "fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
fs.writeFileSync("/output/" + name.replace(".in", ".out"), data.map((byte) => (byte | 32) >= 97 && (byte | 32) <= 122 ? byte ^ 32 : byte));
