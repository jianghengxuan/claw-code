export type SyntaxTheme = {
  name: string;
};

export class ColorDiff {
  constructor(
    _patch: unknown,
    _firstLine: string | null,
    _filePath: string,
    _fileContent?: string,
  ) {}

  render(
    _theme: string,
    _width: number,
    _dim: boolean,
  ): string[] | null {
    return null;
  }
}

export class ColorFile {
  constructor(_code: string, _filePath: string) {}

  render(
    _theme: string,
    _width: number,
    _dim: boolean,
  ): string[] | null {
    return null;
  }
}

export function getSyntaxTheme(themeName: string): SyntaxTheme {
  return { name: themeName };
}
