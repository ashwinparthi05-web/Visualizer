import React from 'react';

const INLINE_CODE_ONLY_RE = /(`[^`]+`)/g;
const RICH_TOKEN_RE = /(\*\*[^*]+\*\*|`[^`]+`)/g;
const BOLD_STRIP_RE = /\*\*([^*]+)\*\*/g;
const CODE_STRIP_RE = /`([^`]+)`/g;

function renderInlineCodeOnly(text: string, keyPrefix: string): React.ReactNode {
  if (!text.includes('`')) return text;
  const parts = text.split(INLINE_CODE_ONLY_RE);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="bg-[var(--bg-panel-tint)] border border-[var(--line)] rounded px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-[var(--ink)] mx-[1px] inline-block leading-[1.25] align-baseline not-italic"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

/**
 * Parses `**bold**` into <strong> and `` `code` `` into styled inline <code> pills.
 * Supports inline code nested inside bold spans (e.g. `**use `super()`**`).
 */
export function renderRichText(text: string): React.ReactNode {
  if (!text || (!text.includes('`') && !text.includes('**'))) return text;

  const parts = text.split(RICH_TOKEN_RE);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.length >= 4 && part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      return (
        <strong key={idx} className="font-bold text-[#1E1B24]">
          {renderInlineCodeOnly(inner, `b-${idx}`)}
        </strong>
      );
    }
    if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
      const inner = part.slice(1, -1);
      return (
        <code
          key={idx}
          className="bg-[var(--bg-panel-tint)] border border-[var(--line)] rounded px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-[var(--ink)] mx-[1px] inline-block leading-[1.25] align-baseline not-italic"
        >
          {inner}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Removes `**bold**` and `` `code` `` markers for plain-text HTML attributes or SVG <text>.
 */
export function stripMarkdown(text: string): string {
  if (!text || (!text.includes('`') && !text.includes('**'))) return text;
  return text.replace(BOLD_STRIP_RE, '$1').replace(CODE_STRIP_RE, '$1');
}

interface RichTextProps {
  text: string;
  className?: string;
}

export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  if (className) {
    return <span className={className}>{renderRichText(text)}</span>;
  }
  return <>{renderRichText(text)}</>;
};
