/** @type {import("@sveltejs/vite-plugin-svelte").SvelteConfig} */
export default {
  // Erzwingt Svelte-5-Runes in allen Komponenten: alte Svelte-4-Syntax
  // (export let, $:, on:click …) wird zum Fehler, statt still weiterzulaufen.
  compilerOptions: { runes: true },
}
