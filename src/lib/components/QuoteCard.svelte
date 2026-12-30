<script lang="ts">
	import type { Quote } from '#lib/types/types.ts';
	import { themeFor } from '#lib/utils/themes.ts';

	let { quote }: { quote: Quote } = $props();

	const theme = $derived(themeFor(quote.id));

	let liked = $state(false);

	function toggleLike() {
		liked = !liked;
	}
</script>

<section class={['grid h-dvh snap-start snap-always place-items-center p-6 md:p-12', theme]}>
	<figure class="max-w-2xl">
		<blockquote
			class="font-serif text-[clamp(1.4rem,4vw,2.2rem)] leading-snug text-balance [&_p+p]:mt-4"
		>
			<!-- Safe: html comes from our own .md files, rendered at build time -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html quote.html}
		</blockquote>

		<figcaption class="mt-6 flex items-center justify-between gap-4">
			<div class="text-sm tracking-wide opacity-60">
				<cite class="font-medium not-italic">{quote.book}</cite>
				<span aria-hidden="true">·</span>
				{quote.author}
			</div>

			<button
				type="button"
				aria-label="Like quote"
				aria-pressed={liked}
				onclick={toggleLike}
				class={[
					'rounded-full p-2 transition-colors hover:scale-110 active:scale-90',
					liked ? 'text-rose-500' : 'opacity-40 hover:opacity-70'
				]}
			>
				<svg
					viewBox="0 0 24 24"
					class={['size-7', liked && 'pop']}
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
</section>

<style>
	@keyframes pop {
		0% {
			transform: scale(1);
		}
		40% {
			transform: scale(1.4);
		}
		70% {
			transform: scale(0.9);
		}
		100% {
			transform: scale(1);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.pop {
			animation: pop 0.4s ease-out;
		}
	}
</style>
