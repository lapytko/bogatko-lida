// Safe output helpers: escaping, inline accent convention, richtext sanitizer, typography.
// No new npm dependencies.

const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function esc(text) {
  if (text == null) return '';
  return String(text).replace(/[&<>"']/g, c => ESC_MAP[c]);
}

// inline: after esc, convert [[text]] -> <em>text</em> and **text** -> <b>text</b>.
export function inline(text) {
  let s = esc(text);
  s = s.replace(/\[\[(.+?)\]\]/g, '<em>$1</em>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  return s;
}

// rich: for Strapi 5 richtext (Markdown) or seeded HTML. Sanitizes with an allowlist.
const ALLOWED = new Set(['P', 'BR', 'B', 'STRONG', 'EM', 'I', 'UL', 'OL', 'LI', 'A']);
function sanitize(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 1) { // element
        if (!ALLOWED.has(child.tagName)) {
          // unwrap disallowed element (keep text children)
          walk(child);
          child.replaceWith(...child.childNodes);
          continue;
        }
        // strip all attributes except safe href on <a>
        const href = child.tagName === 'A' ? child.getAttribute('href') : null;
        for (const attr of [...child.attributes]) child.removeAttribute(attr.name);
        if (child.tagName === 'A' && href && /^(https?:|tel:|mailto:)/i.test(href)) {
          child.setAttribute('href', href);
          child.setAttribute('rel', 'noopener');
        }
        walk(child);
      } else if (child.nodeType === 8) { // comment
        child.remove();
      }
    }
  };
  walk(tpl.content);
  return tpl.innerHTML;
}

function markdownToHtml(md) {
  const blocks = String(md).split(/\n{2,}/).map(b => b.trim()).filter(Boolean);
  return blocks.map(b => {
    let s = esc(b)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\*(.+?)\*/g, '<i>$1</i>');
    return `<p>${s}</p>`;
  }).join('');
}

export function rich(value) {
  if (value == null) return '';
  const s = String(value).trim();
  if (!s) return '';
  // If it looks like HTML (starts with a tag), sanitize; else treat as Markdown.
  const html = /^<[a-z!/]/i.test(s) ? s : markdownToHtml(s);
  return sanitize(html);
}

// typo: insert non-breaking space after short prepositions/conjunctions/particles.
const SHORT = new Set(['и', 'в', 'к', 'с', 'о', 'у', 'на', 'по', 'не', 'за', 'от', 'до', 'из', 'для', 'а']);
export function typo(text) {
  if (text == null) return '';
  // Operate on escaped text; insert &nbsp; after a short word followed by a space.
  return esc(text).replace(/\b(\S+)\s+/g, (m, w) => {
    if (SHORT.has(w.toLowerCase())) return w + '&nbsp;';
    return m;
  });
}