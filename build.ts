import { $ } from "bun";

const build = await Bun.build({
	entrypoints: ["./src/index.ts"],
	outdir: "./dist",
	target: "browser",
	minify: true,
});

await $`cp -r ./public/* ./dist`;
