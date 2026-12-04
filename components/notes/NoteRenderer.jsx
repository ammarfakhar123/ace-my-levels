import KatexFormula from './KatexFormula';
import { sanitizeRichHtml } from '@/lib/utils/sanitize';
import { Lightbulb, AlertTriangle, BookOpen, Calculator, FlaskConical, FileText } from 'lucide-react';
import styles from './NoteRenderer.module.css';

export default function NoteRenderer({ blocks = [], richHtml = null }) {
  if ((!blocks || blocks.length === 0) && richHtml) {
    return (
      <div
        className={styles.richBody}
        dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(richHtml) }}
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      {blocks.map((block) => {
        const c = block.content || {};
        const pageBadge = block.source_page_number ? (
          <span className={styles.pageRef} title={`Original PDF page ${block.source_page_number}`}>
            p.{block.source_page_number}
          </span>
        ) : null;

        switch (block.block_type) {
          case 'heading': {
            const Tag = c.level === 3 ? 'h3' : 'h2';
            return (
              <Tag key={block.id} className={styles.heading}>
                <span>{c.text}</span>
                {pageBadge}
              </Tag>
            );
          }

          case 'paragraph':
            return (
              <p key={block.id} className={styles.paragraph}>
                {c.text}
              </p>
            );

          case 'list':
            return (
              <ul key={block.id} className={styles.list}>
                {(c.items || []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );

          case 'ordered_list':
            return (
              <ol key={block.id} className={styles.list}>
                {(c.items || []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
            );

          case 'definition':
            return (
              <div key={block.id} className={styles.definitionBox}>
                <div className={styles.boxHeader}>
                  <BookOpen size={17} />
                  <strong>{c.term || 'Definition'}</strong>
                  {pageBadge}
                </div>
                <p className={styles.preLine}>{c.text}</p>
              </div>
            );

          case 'equation':
          case 'formula':
            return (
              <div key={block.id} className={styles.equationBox}>
                <div className={styles.boxHeader}>
                  <Calculator size={17} />
                  <strong>{c.label || 'Equation'}</strong>
                  {pageBadge}
                </div>
                {c.latex && (
                  <div className={styles.katexWrap}>
                    <KatexFormula latex={c.latex} displayMode />
                  </div>
                )}
                {c.plain && <p className={styles.plainEq}>{c.plain}</p>}
              </div>
            );

          case 'table':
            return (
              <figure key={block.id} className={styles.tableWrap}>
                {c.caption && (
                  <figcaption className={styles.tableCaption}>
                    <span>{c.caption}</span>
                    {pageBadge}
                  </figcaption>
                )}
                <div className={styles.tableScroll}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {(c.headers || []).map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(c.rows || []).map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </figure>
            );

          case 'worked_example':
          case 'solved_numerical':
            return (
              <div key={block.id} className={styles.exampleBox}>
                <div className={styles.boxHeader}>
                  <FileText size={17} />
                  <strong>{c.title || 'Worked Example'}</strong>
                  {pageBadge}
                </div>
                <p className={styles.preLine}>{c.body}</p>
              </div>
            );

          case 'exam_tip':
            return (
              <div key={block.id} className={styles.examTipBox}>
                <div className={styles.boxHeader}>
                  <Lightbulb size={17} />
                  <strong>{c.title || 'Exam Tip'}</strong>
                  {pageBadge}
                </div>
                <p className={styles.preLine}>{c.text}</p>
              </div>
            );

          case 'important_note':
            return (
              <div key={block.id} className={styles.importantBox}>
                <div className={styles.boxHeader}>
                  <BookOpen size={17} />
                  <strong>{c.title || 'Key Points'}</strong>
                  {pageBadge}
                </div>
                {c.items ? (
                  <ul className={styles.list}>
                    {c.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.preLine}>{c.text}</p>
                )}
              </div>
            );

          case 'common_mistakes':
            return (
              <div key={block.id} className={styles.warningBox}>
                <div className={styles.boxHeader}>
                  <AlertTriangle size={17} />
                  <strong>{c.title || 'Common Exam Mistakes'}</strong>
                  {pageBadge}
                </div>
                {c.items ? (
                  <ol className={styles.list}>
                    {c.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <p className={styles.preLine}>{c.text}</p>
                )}
              </div>
            );

          case 'practical':
            return (
              <div key={block.id} className={styles.importantBox}>
                <div className={styles.boxHeader}>
                  <FlaskConical size={17} />
                  <strong>{c.title || 'Practical Investigation'}</strong>
                  {pageBadge}
                </div>
                <p className={styles.preLine}>{c.text}</p>
              </div>
            );

          case 'diagram':
          case 'graph':
            return (
              <figure key={block.id} className={styles.diagramBox}>
                {c.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.imageUrl} alt={c.alt || c.caption || 'Physics diagram'} className={styles.diagramImg} />
                )}
                {c.caption && <figcaption className={styles.diagramCaption}>{c.caption}</figcaption>}
              </figure>
            );

          default:
            return (
              <p key={block.id} className={styles.paragraph}>
                {c.text || JSON.stringify(c)}
              </p>
            );
        }
      })}
    </div>
  );
}
