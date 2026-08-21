import type { JsMinifyOptions } from "@swc/core";
import type { Plugin } from "rollup";

export interface MinifyOptions extends Omit<JsMinifyOptions, "format"> {
  /**
   * If set to 'es', the code will be minified as an ES module.
   */
  format?: "es" | "cjs" | "iife" | "amd" | "system" | "umd";
  /**
   * Set to true to generate a source map.
   */
  sourcemap?: boolean;
  /**
   * Set to true to not include a copy of sources in the source map.
   */
  sourcemapExcludeSources?: boolean;
}

export declare function minify(options?: MinifyOptions): Plugin;
