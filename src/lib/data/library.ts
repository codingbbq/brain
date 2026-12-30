import { parseBook } from './parse.ts';
import type { Book, Quote } from '#lib/types/types.ts';

// Vite replaces this with static imports at build time.
const files = import.meta.glob<string>('/content/books/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

const parsed = Object.entries(files).map(([path, raw]) => {
	const slug = path.split('/').pop()!.replace(/\.md$/, '');
	return parseBook(slug, raw);
});

export const books: Book[] = parsed.map((p) => p.book);
export const quotes: Quote[] = parsed.flatMap((p) => p.quotes);
