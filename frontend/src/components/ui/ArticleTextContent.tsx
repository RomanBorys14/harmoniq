import { Fragment, useMemo } from "react";
import {
  parseRichTextBlocks,
  type RichTextInlineToken,
} from "@/utils/article-text";

type ArticleTextContentProps = {
  text: string;
  className?: string;
  paragraphClassName?: string;
  listClassName?: string;
  listItemClassName?: string;
  emptyPlaceholder?: string;
};

const renderInlineTokens = (
  tokens: RichTextInlineToken[],
  keyPrefix: string,
  emptyClassName?: string,
) => {
  if (tokens.length === 0) {
    return <span className={emptyClassName ?? "inline-block h-[1em]"} />;
  }

  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`;

    if (token.kind === "bold") {
      return (
        <strong key={key} className="break-words [overflow-wrap:anywhere]">
          {token.value}
        </strong>
      );
    }

    if (token.kind === "italic") {
      return (
        <em key={key} className="break-words [overflow-wrap:anywhere]">
          {token.value}
        </em>
      );
    }

    return (
      <span key={key} className="break-words [overflow-wrap:anywhere]">
        {token.value}
      </span>
    );
  });
};

export const ArticleTextContent = ({
  text,
  className = "space-y-4",
  paragraphClassName = "leading-[1.45]",
  listClassName = "space-y-2 pl-6",
  listItemClassName = "leading-[1.45]",
  emptyPlaceholder,
}: ArticleTextContentProps) => {
  const blocks = useMemo(() => parseRichTextBlocks(text), [text]);

  if (blocks.length === 0) {
    if (!emptyPlaceholder) {
      return null;
    }

    return (
      <p className="min-w-0 break-words text-sm text-[#5e6f6a] [overflow-wrap:anywhere]">
        {emptyPlaceholder}
      </p>
    );
  }

  return (
    <div className={`min-w-0 ${className}`}>
      {blocks.map((block, blockIndex) => {
        if (block.kind === "paragraph") {
          return (
            <p
              key={`paragraph-${blockIndex}`}
              className={`${paragraphClassName} min-w-0 break-words [overflow-wrap:anywhere]`}
            >
              {block.lines.map((line, lineIndex) => (
                <Fragment key={`line-${blockIndex}-${lineIndex}`}>
                  {renderInlineTokens(line, `p-${blockIndex}-${lineIndex}`)}
                  {lineIndex < block.lines.length - 1 ? <br /> : null}
                </Fragment>
              ))}
            </p>
          );
        }

        if (block.kind === "ul") {
          return (
            <ul
              key={`ul-${blockIndex}`}
              className={`list-disc min-w-0 ${listClassName}`}
            >
              {block.items.map((item, itemIndex) => (
                <li
                  key={`ul-item-${blockIndex}-${itemIndex}`}
                  className={`${listItemClassName} min-w-0 break-words [overflow-wrap:anywhere]`}
                >
                  {renderInlineTokens(item, `ul-${blockIndex}-${itemIndex}`)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <ol
            key={`ol-${blockIndex}`}
            className={`list-decimal min-w-0 ${listClassName}`}
          >
            {block.items.map((item, itemIndex) => (
              <li
                key={`ol-item-${blockIndex}-${itemIndex}`}
                className={`${listItemClassName} min-w-0 break-words [overflow-wrap:anywhere]`}
              >
                {renderInlineTokens(item, `ol-${blockIndex}-${itemIndex}`)}
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
};
