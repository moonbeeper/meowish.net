declare module "oslllo-svg-fixer" {
  interface SVGFixer {
    fixString(svg: string | Buffer, resolution?: number): Promise<string>;
  }
  const SVGFixer: SVGFixer;
  export = SVGFixer;
}
