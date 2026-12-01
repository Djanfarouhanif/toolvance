---
name: writing-meta-descriptions
description: Writes SEO title tags and meta descriptions for web pages in English or French. Use when the user asks for a page title, meta description or search snippet, or wants existing ones reviewed.
license: MIT
---

# Writing title tags and meta descriptions

Produce a title tag and a meta description for each page the user gives you, or review the ones they already have. The goal is an accurate, specific search snippet that makes the right people click, not a block of keywords.

## Step 1: Collect the inputs

For each page, identify:

- **What the page is**: its main topic, and what a visitor can do or learn there.
- **Page type**: home page, tool, article, product, category, documentation, contact, etc.
- **Language**: English or French. If the page text and the user's request disagree, write in the language of the page. If it is unclear, ask.
- **Brand name**: the site or company name, if the user wants it in the title.
- **Primary query**: the search phrase the page should match. If the user does not give one, infer it from the page content and say which one you chose.

If the user gives only a URL or a page name, ask for the page content or a short summary. Do not invent features, prices, numbers or claims that are not in the material provided.

## Step 2: Write the title tag

1. Put the most specific information first: what the page is about, in the words people search with.
2. Add the brand at the end, separated by ` | ` or ` - `, unless the user says otherwise. On the home page the brand can come first.
3. Aim for roughly 50-60 characters, spaces included. This is a practical guideline, not a rule: search engines truncate titles by display width, so a shorter title is less likely to be cut.
4. Make every title unique across the pages you are given. If two pages would get the same title, the pages probably need to be differentiated: point this out.
5. Use sentence case or title case consistently with the site's existing titles if the user shows some. In French, use sentence case (only the first word and proper nouns capitalised).

## Step 3: Write the meta description

1. Summarise what the visitor will find or be able to do, in one or two complete sentences.
2. Include the primary query once, naturally. Never repeat a keyword to "boost" it.
3. Mention one concrete differentiator that is true for this page: free, no sign-up, runs in the browser, a specific number of examples, a date, a format. Only use facts present in the input.
4. Aim for roughly 120-160 characters. Again a guideline: longer text may be cut in results, and very short text wastes the space.
5. End with a clear next step when it fits ("Try it free", "Read the guide"), but avoid generic marketing phrases ("best in class", "ultimate", "amazing").
6. Do not use double quotes inside the description: they can break the HTML attribute if the value is not escaped.
7. Make every description unique. A description shared by many pages is worse than none.

Be honest with the user that search engines may rewrite the title or show a different snippet, for example when they find text on the page that better matches a query. A good meta description makes that less likely but cannot prevent it.

## Step 4: Language-specific rules

**English**

- Prefer active verbs at the start of the description ("Convert", "Learn", "Compare").
- Use American or British spelling consistently with the rest of the site.

**French**

- Write natural French, not a word-for-word translation of the English version. Rebuild the sentence around what a French speaker would search for.
- Apply French typography: a space before `:`, `;`, `!` and `?`, and guillemets « » rather than straight quotes (for the reason above, avoid quotes altogether in the description when possible).
- French phrasing often runs longer than English, so trim adjectives before you cut information.
- Use "vous" for the reader unless the site clearly addresses users with "tu".

When the user wants both languages, write each one directly from the page content. Never present a French version that is just the English one translated literally.

## Step 5: Check before answering

Run this checklist on every pair and fix anything that fails:

- [ ] The title says what the page is about in the first few words.
- [ ] The title is about 60 characters or fewer.
- [ ] The description is about 120-160 characters and made of complete sentences.
- [ ] Every claim is supported by the content the user provided.
- [ ] The primary query appears once, naturally, in the title or description (ideally both).
- [ ] No keyword stuffing, no repeated words for emphasis, no all-caps.
- [ ] No double quotes in the description.
- [ ] Each title and each description is unique across the set.
- [ ] Language and typography match the page language.

Count characters precisely (spaces included) rather than estimating.

## Output format

For each page, answer with this block:

```
### <Page name or URL>
Language: <en|fr>
Primary query: <query>

Title (<N> chars): <title>
Meta description (<N> chars): <description>

Why: <one or two sentences on the choices made>
```

When the user asks for code, also give the HTML:

```html
<title>Title here</title>
<meta name="description" content="Description here">
```

When reviewing existing tags, list for each page: the current text with its length, the problems found (refer to the checklist items), and a proposed replacement in the format above. If the existing tags are already good, say so instead of changing them for the sake of it.

For more than five pages, add a short summary at the end listing duplicates or pages that are too similar to be told apart.

For worked examples of good and weak snippets, see [references/examples.md](references/examples.md).
