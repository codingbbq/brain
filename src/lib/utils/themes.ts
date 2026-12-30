const themes = [
	'bg-amber-50 text-amber-950 dark:bg-amber-950 dark:text-amber-50',
	'bg-emerald-50 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-50',
	'bg-sky-50 text-sky-950 dark:bg-sky-950 dark:text-sky-50',
	'bg-violet-50 text-violet-950 dark:bg-violet-950 dark:text-violet-50',
	'bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100'
];

/** Same id always gives the same theme, even if the feed order changes later. */
export function themeFor(id: string): string {
	let hash = 0;
	for (const ch of id) {
		hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
	}
	return themes[hash % themes.length];
}
