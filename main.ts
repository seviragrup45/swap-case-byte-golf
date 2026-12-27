import fs from "fs";

for (const file of fs.readdirSync("/input")) {
  fs.writeFileSync(
    "/output/" + file.slice(0, -3) + ".out",
    fs.readFileSync("/input/" + file).map((code) =>
      code >= 65 && code <= 90 ? code + 32 : code >= 97 && code <= 122 ? code - 32 : code
    )
  );
}
