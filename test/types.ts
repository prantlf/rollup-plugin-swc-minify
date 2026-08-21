import { minify } from "../lib/index.js";

declare type testCallback = () => void;
declare function test(label: string, callback: testCallback): void;

test("Type declarations for TypeScript", () => {
  minify();
  minify({});
  minify({ format: "es" });
  minify({ format: "cjs" });
  minify({ format: "iife" });
  minify({ sourcemap: true });
  minify({ sourcemapExcludeSources: true });
});
