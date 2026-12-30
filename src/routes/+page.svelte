<script lang="ts">
	import QuoteCard from '#lib/components/QuoteCard.svelte';
	import type { Quote } from '#lib/types/types.ts';

	let feed: HTMLElement | undefined = $state();

	const quotes: Quote[] = [
		{
			id: 'htgr-1',
			text: 'Knowledge learned the hard way combined with avoidance of error, whenever and wherever possible, is the soundest basis for success in any endeavour.',
			book: 'How to Get Rich',
			author: 'Felix Dennis'
		},
		{
			id: 'htgr-2',
			text: 'What kind of people get to become rich? Not those who want to and not those who need to, but those who are utterly determined to - whatever it takes.',
			book: 'How to Get Rich',
			author: 'Felix Dennis'
		},
		{
			id: 'htgr-3',
			text: "'If you can actually count your money, you are not really a rich man.' - J. Paul Getty",
			book: 'How to Get Rich',
			author: 'Felix Dennis'
		},
		{
			id: 'htgr-4',
			text: "Money is colour-blind, race-blind, sex-blind, degree-blind and couldn't care less who brought you up or in what circumstances. Money is one of the most neutral substances on earth.",
			book: 'How to Get Rich',
			author: 'Felix Dennis'
		}
	];

	function go(direction: 1 | -1) {
		if (!feed) return;
		const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
		feed.scrollBy({
			top: direction * feed.clientHeight,
			behavior: reduceMotion ? 'auto' : 'smooth'
		});
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		// Don't hijack keys while typing (we'll add inputs later)
		if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;

		if (e.key === 'ArrowDown' || e.key === 'j') {
			e.preventDefault();
			go(1);
		} else if (e.key === 'ArrowUp' || e.key === 'k') {
			e.preventDefault();
			go(-1);
		}
	}
</script>

<svelte:window {onkeydown} />

<h1 class="sr-only">Brain</h1>

<main bind:this={feed} class="h-dvh snap-y snap-mandatory overflow-y-auto">
	{#each quotes as quote (quote.id)}
		<QuoteCard {quote} />
	{/each}

	<p
		aria-hidden="true"
		class="pointer-events-none fixed inset-x-0 bottom-4 hidden text-center text-xs tracking-wide text-stone-500/70 md:block"
	>
		<kbd>J</kbd> / <kbd>K</kbd> or <kbd>↑</kbd> <kbd>↓</kbd> to navigate
	</p>
</main>
