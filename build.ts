const build = await Bun.build({
	entrypoints: ["./src/index.ts"],
	outdir: "./dist",
	target: "browser",
	minify: true,
});

console.log(build);

const urlEncoded = encodeURIComponent((await build.outputs[0]?.text()) ?? "");
const executable = `javascript:${urlEncoded}`;

await Bun.write("./dist/executable.js", executable);
