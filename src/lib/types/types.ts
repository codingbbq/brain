export type BookStatus = 'to-read' | 'reading' | 'finished';

export type Book = {
	slug: string;
	title: string;
	author: string;
	status: BookStatus;
	started: string | null;
	finished: string | null;
	rating: number | null;
	tags: string[];
};

export type Quote = {
	id: string;
	/** Markdown source, exactly as you wrote it */
	text: string;
	/** Rendered HTML of `text` */
	html: string;
	book: string;
	bookSlug: string;
	author: string;
};
