import { marked } from 'marked';
import { hashString } from '#lib/utils/hash.ts';
import type { Book, BookStatus, Quote } from '#lib/types/types.ts';

const STATUSES: BookStatus[] = ['to-read', 'reading', 'finished'];

type Value = string | string[] | null;

/**
 * Minimal frontmatter parser. Supports `key: value`, `key: [a, b]`,
 * empty values (-> null) and trailing `# comments`.
 * Not supported: nested objects, multi-line values (use the `yaml` package if you need them).
 */
function parseFrontmatter(block: string): Record<string, Value> {
	const data: Record<string, Value> = {};

	for (const line of block.split('\n')) {
		const colon = line.indexOf(':');
		if (colon === -1 || line.trimStart().startsWith('#')) continue;

		const key = line.slice(0, colon).trim();
		const value = line
			.slice(colon + 1)
			.replace(/\s+#.*$/, '') // strip trailing comment
			.trim()
			.replace(/^(['"])(.*)\1$/, '$2'); // strip surrounding quotes

		if (value === '') {
			data[key] = null;
		} else if (value.startsWith('[') && value.endsWith(']')) {
			data[key] = value
				.slice(1, -1)
				.split(',')
				.map((s) => s.trim())
				.filter(Boolean);
		} else {
			data[key] = value;
		}
	}
	return data;
}

const asString = (v: Value | undefined) => (typeof v === 'string' ? v : null);

export function parseBook(slug: string, raw: string): { book: Book; quotes: Quote[] } {
	// Windows editors may save CRLF line endings; normalise first
	const source = raw.replace(/\r\n/g, '\n');

	const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!match) throw new Error(`${slug}.md: missing frontmatter block`);
	const [, head, body] = match;

	const meta = parseFrontmatter(head);
	const rating = asString(meta.rating);

	const book: Book = {
		slug,
		title: asString(meta.title) ?? slug,
		author: asString(meta.author) ?? 'Unknown',
		status: STATUSES.find((s) => s === meta.status) ?? 'to-read',
		started: asString(meta.started),
		finished: asString(meta.finished),
		rating: rating ? Number(rating) : null,
		tags: Array.isArray(meta.tags) ? meta.tags : []
	};

	const quotes: Quote[] = body
		.split(/^---[ \t]*$/m) // a line that is exactly ---
		.map((chunk) => chunk.trim())
		.filter(Boolean)
		.map((text) => ({
			id: `${slug}-${hashString(text)}`,
			text,
			html: marked.parse(text, { async: false, breaks: true }),
			book: book.title,
			bookSlug: slug,
			author: book.author
		}))
		// identical text twice would give duplicate {#each} keys
		.filter((q, i, all) => all.findIndex((o) => o.id === q.id) === i);

	return { book, quotes };
}
