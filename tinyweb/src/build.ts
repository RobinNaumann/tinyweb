import dts from "bun-plugin-dts";

const base = "./tinyweb/";
const src = `${base}src/`;

async function build() {
  // create an empty tsconfig file
  await Bun.write(`${src}tsconfig.json`, JSON.stringify({}));

  await Bun.build({
    entrypoints: [`${src}tinyweb.ts`],
    outdir: base,
    //minify: true,
    plugins: [
      dts({
        libraries: {
          inlinedLibraries: ["preact", "csstype"],
        },
      }),
    ],
  });

  // delete the tsconfig.json file
  await Bun.file(`${src}/tsconfig.json`).delete();
}
build();
