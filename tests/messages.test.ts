import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { routing } from "@/i18n/routing";

const dir = path.join(process.cwd(), "messages");
const load = (file: string) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));

function keys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === "object"
      ? keys(value as Record<string, unknown>, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe("messages", () => {
  const reference = keys(load(`${routing.defaultLocale}.json`)).sort();

  it("has a messages file for every active locale", () => {
    for (const locale of routing.locales) {
      expect(fs.existsSync(path.join(dir, `${locale}.json`)), `messages/${locale}.json`).toBe(true);
    }
  });

  // Any messages/*.json (even for a locale not switched on yet) must have exactly the same keys.
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    it(`${file} has the same keys as the default locale`, () => {
      expect(keys(load(file)).sort()).toEqual(reference);
    });
  }
});
