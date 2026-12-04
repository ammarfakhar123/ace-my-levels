import katex from 'katex';

export default function KatexFormula({ latex, displayMode = true }) {
  if (!latex) return null;

  let html = '';
  try {
    html = katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return <code>{latex}</code>;
  }

  return (
    <span
      className={displayMode ? 'katex-display-wrap' : 'katex-inline-wrap'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
