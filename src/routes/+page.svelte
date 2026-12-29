<script lang="ts">
	const quote = {
		text: 'Knowledge learned the hard way combined with avoidance of error, whenever and wherever possible, is the soundest basis for success in any endeavour.',
		book: 'How to Get Rich',
		author: 'Felix Dennis'
	};
</script>

<main
	class="grid min-h-dvh place-items-center bg-stone-50 p-6 text-stone-900 dark:bg-stone-950 dark:text-stone-100"
>
	<figure class="max-w-2xl">
		<blockquote
			class="font-serif text-[clamp(1.4rem,4vw,2.2rem)] leading-snug text-balance"
		>
			{quote.text}
		</blockquote>

		<figcaption class="mt-6 text-sm tracking-wide text-stone-500 dark:text-stone-400">
			<h1 class="inline font-medium">{quote.book}</h1>
			<span aria-hidden="true">·</span>
			{quote.author}
		</figcaption>
	</figure>
</main>