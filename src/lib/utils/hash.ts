/** Small, stable, non-cryptographic hash. Gives short base-36 ids. */
export function hashString(input: string): string {
	let hash = 0;
	for (const ch of input) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
	return hash.toString(36);
}
