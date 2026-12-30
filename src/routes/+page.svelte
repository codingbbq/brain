<script lang="ts">
	import QuoteCard from '#lib/components/QuoteCard.svelte';
	import type { Quote } from '#lib/types/types.ts';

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
</script>

<h1 class="sr-only">Brain</h1>

<main
	class="h-dvh snap-y snap-mandatory overflow-y-auto bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100"
>
	{#each quotes as quote (quote.id)}
		<QuoteCard {quote} />
	{/each}
</main>
