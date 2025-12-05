<script>
	import '../app.css';
	
	let { children } = $props();
</script>
<svelte:head>
	<title>
		run-vanila
	</title>
</svelte:head>
{@render children()}
