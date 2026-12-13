export type RichTextInlineToken = {
  kind: "text" | "bold" | "italic";
  value: string;
};

export type RichTextBlock =
  | {
      kind: "paragraph";
      lines: RichTextInlineToken[][];
    }
  | {
      kind: "ul" | "ol";
      items: RichTextInlineToken[][];
    };

const INLINE_MARKUP_RE = /(\*\*[^*\n]+?\*\*|\*[^*\n]+?\*)/gu;
const UL_ITEM_RE = /^\s*-\s+(.+)$/u;
const OL_ITEM_RE = /^\s*\d+\.\s+(.+)$/u;

const parseInlineTokens = (line: string): RichTextInlineToken[] => {
  if (!line) {
    return [];
  }

  const tokens: RichTextInlineToken[] = [];
  let cursor = 0;

  line.replace(INLINE_MARKUP_RE, (chunk, _capture, offset: number) => {
    if (offset > cursor) {
      tokens.push({
        kind: "text",
        value: line.slice(cursor, offset),
      });
    }

    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      const value = chunk.slice(2, -2);
      if (value) {
        tokens.push({ kind: "bold", value });
      } else {
        tokens.push({ kind: "text", value: chunk });
      }
    } else if (chunk.startsWith("*") && chunk.endsWith("*")) {
      const value = chunk.slice(1, -1);
      if (value) {
        tokens.push({ kind: "italic", value });
      } else {
        tokens.push({ kind: "text", value: chunk });
      }
    } else {
      tokens.push({ kind: "text", value: chunk });
    }

    cursor = offset + chunk.length;
    return chunk;
  });

  if (cursor < line.length) {
    tokens.push({
      kind: "text",
      value: line.slice(cursor),
    });
  }

  return tokens;
};

export const parseRichTextBlocks = (text: string): RichTextBlock[] => {
  const normalized = text.replace(/\r\n?/gu, "\n");

  if (!normalized.trim()) {
    return [];
  }

  const lines = normalized.split("\n");
  const blocks: RichTextBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const ulMatch = lines[index].match(UL_ITEM_RE);
    if (ulMatch) {
      const items: RichTextInlineToken[][] = [];

      while (index < lines.length) {
        const match = lines[index].match(UL_ITEM_RE);
        if (!match) {
          break;
        }

        items.push(parseInlineTokens(match[1]));
        index += 1;
      }

      blocks.push({ kind: "ul", items });
      continue;
    }

    const olMatch = lines[index].match(OL_ITEM_RE);
    if (olMatch) {
      const items: RichTextInlineToken[][] = [];

      while (index < lines.length) {
        const match = lines[index].match(OL_ITEM_RE);
        if (!match) {
          break;
        }

        items.push(parseInlineTokens(match[1]));
        index += 1;
      }

      blocks.push({ kind: "ol", items });
      continue;
    }

    const paragraphLines: RichTextInlineToken[][] = [];

    while (
      index < lines.length &&
      !UL_ITEM_RE.test(lines[index]) &&
      !OL_ITEM_RE.test(lines[index])
    ) {
      paragraphLines.push(parseInlineTokens(lines[index]));
      index += 1;
    }

    while (
      paragraphLines.length > 0 &&
      paragraphLines[paragraphLines.length - 1].length === 0
    ) {
      paragraphLines.pop();
    }

    if (paragraphLines.length > 0) {
      blocks.push({
        kind: "paragraph",
        lines: paragraphLines,
      });
    }
  }

  return blocks;
};

const inlineTokensToText = (tokens: RichTextInlineToken[]): string =>
  tokens.map((token) => token.value).join("");

export const toPlainTextFromRichText = (text: string): string => {
  const blocks = parseRichTextBlocks(text);

  if (blocks.length === 0) {
    return text;
  }

  const lines: string[] = [];

  blocks.forEach((block) => {
    if (block.kind === "paragraph") {
      block.lines.forEach((line) => {
        lines.push(inlineTokensToText(line));
      });
      return;
    }

    block.items.forEach((item) => {
      lines.push(inlineTokensToText(item));
    });
  });

  return lines.join("\n");
};
