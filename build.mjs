import { build } from "esbuild";
import { cpSync, rmSync } from "node:fs";
rmSync("dist", { recursive: true, force: true });
cpSync("public", "dist", { recursive: true });
await build({
  entryPoints: ["app.jsx"],
  bundle: true,
  minify: true,
  loader: { ".woff2": "file", ".woff": "file" },
  outdir: "dist",
  legalComments: "linked",
});
