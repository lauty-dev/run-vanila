<script lang="ts">
    import { onMount } from 'svelte';
    import { HtmlValor,CssValor,JsValor } from "./app"
    import { compile } from "$lib/compilador"
	// if you want to get themes, feel free to import exportedThemes, nativeThemes, or themeNames.
	import Monaco from 'svelte-monaco';
let {lenjuage,valor} = $props();

function derive () {
    
    if(lenjuage === "html"){
    $HtmlValor = valor 

}
if(lenjuage === "css"){
 $CssValor = valor

}
if(lenjuage === "javascript"){
   $JsValor=  valor 
   
}
compile($HtmlValor,$CssValor,$JsValor)
}
	// this is fully reactive! setting valor to another string will change the editor accordingly
$effect(derive)


</script> 

<div id="editor" class="h-full w-full relative bg-zinc-900">
	<!-- event.detail is the monaco instance. All options are reactive! -->
	<Monaco
		options={{ language: lenjuage, automaticLayout: true }}
		theme="vs-dark"
		on:ready={(event) => event.detail.onDidChangeModelContent(derive)}
		bind:value={valor}
	/>
    <p class="absolute bottom-2 right-2 z-50  text-black">
 
	<slot></slot>
    </p>
</div> 
 
