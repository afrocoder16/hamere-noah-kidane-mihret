# Translations

The website is written in English. The Amharic button replaces the English text in the visitor's browser by looking each piece up in a dictionary.

## The three dictionaries

| File | Contents | Priority |
| --- | --- | --- |
| [`src/i18n/am.json`](../src/i18n/am.json) | The large base dictionary | Lowest |
| [`src/i18n/am-overrides.ts`](../src/i18n/am-overrides.ts) | Reviewed wording | Overrides `am.json` |
| [`src/i18n/am-give.ts`](../src/i18n/am-give.ts) | The Give page | Overrides both |

Put corrections in `am-overrides.ts` (or `am-give.ts` for the Give page) and leave `am.json` as it is. That keeps reviewed wording in one place.

## Adding or correcting a translation

Each entry pairs the exact English with the Amharic:

```ts
'Explore Our Faith': 'እምነታችንን ያስሱ',
```

The English side must match one piece of page text **exactly**: the same words, capital letters, punctuation, and kind of apostrophe (`’` and `'` differ). Spaces at the two ends do not matter.

A sentence broken up by formatting is several pieces. A heading that shows “people” in italics inside “A parish is people who stay.” needs three entries: `A parish is`, `people`, and `who stay.`

Do not add the same English text twice in one file. `npm run check` reports it.

## Finding what is still in English

1. Open the page and switch to Amharic.
2. Open the browser's developer tools (F12) and go to **Console**.
3. Paste this and press Enter:

```js
const left = new Set();
const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walk.nextNode()) {
  const node = walk.currentNode;
  if (node.parentElement.closest('script, style, noscript, [data-language-label]')) continue;
  const text = node.nodeValue.trim();
  if (/[A-Za-z]{3}/.test(text)) left.add(text);
}
console.log([...left].map((text) => JSON.stringify(text) + ': \'\',').join('\n'));
```

Each line printed is the exact English to use as an entry. Some will be names or addresses that should stay as they are.

This lists visible text only. Descriptions of images and form hints are translated too; check them in the page source.

## What is translated

Visible text, the browser tab title, and the `alt`, `aria-label`, `title`, `placeholder`, and `content` attributes. Text added to the page later by a script is translated as it appears.

The monthly calendar writes its own Amharic, in [`FaithCalendar.astro`](../src/components/faith/FaithCalendar.astro). Messages written by the Give page's script are translated in that script. News posts need no entries: each card shows the Amharic and English written in the sheet.

## Keeping translations current

When an English sentence changes, its old entry stops matching and the new sentence appears in English until a new entry is added. Check Amharic after editing page text.


A few Amharic date labels on the About timeline (for example "4ኛው መቶ ክፍለ ዘመን") use non-breaking spaces between the words of "መቶ ክፍለ ዘመን", so the phrase stays together when the label wraps. They look like ordinary spaces. Keep them when you edit those entries, or copy the whole value.