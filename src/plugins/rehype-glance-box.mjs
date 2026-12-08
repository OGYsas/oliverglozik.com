// Wraps a blog post's "… at a glance", "Key takeaways" or "Key points" section (the h2 and
// everything up to the next h2) in <div class="glance-box"> so it gets a coloured card.
const MATCH = /at a glance|key takeaways|key points/i;

const text = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(text).join('');

const isH2 = (node) => node.type === 'element' && node.tagName === 'h2';

export default function rehypeGlanceBox() {
  return (tree) => {
    const out = [];
    let box = null;
    for (const node of tree.children) {
      if (isH2(node)) {
        box = null;
        if (MATCH.test(text(node))) {
          box = { type: 'element', tagName: 'div', properties: { className: ['glance-box'] }, children: [] };
          out.push(box);
        }
      }
      (box ? box.children : out).push(node);
    }
    tree.children = out;
  };
}
