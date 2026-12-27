import fs from "fs";

for (const file of fs.readdirSync("/input")) {
  fs.writeFileSync(
    "/output/" + file.slice(0, -3) + ".out",
    fs.readFileSync("/input/" + file).map((byte) =>
      byte >= 65 && byte <= 90 ? byte + 32 : byte >= 97 && byte <= 122 ? byte - 32 : byte
    )
  );
}
