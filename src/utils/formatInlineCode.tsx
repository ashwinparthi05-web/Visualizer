import React from 'react';
import { renderRichText, stripMarkdown } from '../components/RichText';

/**
 * Delegates inline code + bold markdown formatting to the shared RichText renderer.
 */
export function renderInlineCode(text: string): React.ReactNode {
  return renderRichText(text);
}

/**
 * Removes surrounding backticks and bold markers for plain-text attributes like title, aria-label, or SVG text.
 */
export function stripBackticks(text: string): string {
  return stripMarkdown(text);
}

interface InlineCodeTextProps {
  text: string;
  className?: string;
}

export const InlineCodeText: React.FC<InlineCodeTextProps> = ({ text, className }) => {
  if (className) {
    return <span className={className}>{renderRichText(text)}</span>;
  }
  return <>{renderRichText(text)}</>;
};
