import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { APIRoute } from "astro";

// ブラウザに配信される第三者の素材だけを原文のまま載せる。原文が読めなければビルドを止める
const root = process.cwd();

const entries = [
  {
    name: "Tailwind CSS",
    pkg: "tailwindcss",
    use: "CSS (/_astro/*.css)",
    licenseFile: "node_modules/tailwindcss/LICENSE",
  },
  {
    name: "Tailwind CSS Typography",
    pkg: "@tailwindcss/typography",
    use: "CSS (/_astro/*.css)",
    licenseFile: "node_modules/@tailwindcss/typography/LICENSE",
  },
  {
    name: "Noto Sans JP",
    pkg: "@fontsource-variable/noto-sans-jp",
    use: "web font (/_astro/noto-sans-jp-*.woff2)",
    licenseFile: "node_modules/@fontsource-variable/noto-sans-jp/LICENSE",
  },
  {
    name: "Lucide",
    pkg: "@iconify-json/lucide",
    use: "inline SVG icons",
    licenseFile: "licenses/lucide-LICENSE.txt",
  },
  {
    name: "Simple Icons",
    pkg: "@iconify-json/simple-icons",
    use: "Bluesky and Twitter icons",
    text: [
      "CC0-1.0: https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md",
      "The logos are trademarks of their respective owners.",
    ].join("\n"),
  },
];

function read(path: string) {
  return readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n").trim();
}

function version(pkg: string) {
  return JSON.parse(read(`node_modules/${pkg}/package.json`)).version as string;
}

const rule = "-".repeat(72);

export const GET: APIRoute = () => {
  const sections = entries.map((entry) =>
    [
      rule,
      `${entry.name} (${entry.pkg} ${version(entry.pkg)})`,
      `Used for: ${entry.use}`,
      rule,
      "",
      entry.licenseFile ? read(entry.licenseFile) : entry.text,
    ].join("\n"),
  );

  const body = [
    "Third-party licenses",
    "",
    "License texts for the third-party fonts, icons and CSS included in tohu-sand.com.",
    "",
    sections.join("\n\n\n"),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
