<script lang="ts">
	const quote = {
		text: 'Knowledge learned the hard way combined with avoidance of error, whenever and wherever possible, is the soundest basis for success in any endeavour.',
		book: 'How to Get Rich',
		author: 'Felix Dennis'
	};

	let liked = $state(false);

	function toggleLike() {
		liked = !liked;
	}
</script>

<main
	class="grid min-h-dvh place-items-center bg-stone-50 p-6 text-stone-900 dark:bg-stone-950 dark:text-stone-100"
>
	<figure class="max-w-2xl">
		<blockquote class="font-serif text-[clamp(1.4rem,4vw,2.2rem)] leading-snug text-balance">
			{quote.text}
		</blockquote>

		<figcaption class="mt-6 flex items-center justify-between gap-4">
			<div class="text-sm tracking-wide text-stone-500 dark:text-stone-400">
				<h1 class="inline font-medium">{quote.book}</h1>
				<span aria-hidden="true">·</span>
				{quote.author}
			</div>

			<button
				type="button"
				aria-label="Like quote"
				aria-pressed={liked}
				onclick={toggleLike}
				class={[
					'rounded-full p-2 transition hover:scale-110 active:scale-95',
					liked ? 'text-rose-500' : 'text-stone-400 hover:text-stone-600'
				]}
			>
				<svg
					viewBox="0 0 24 24"
					class="size-7"
					fill={liked ? 'currentColor' : 'none'}
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path
						d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"
					/>
				</svg>
			</button>
		</figcaption>
	</figure>
</main>