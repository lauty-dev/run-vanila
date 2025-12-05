<script>

    let {text , onClick = () => {}} = $props();
</script>

<button onclick={onClick} class="relative group text-slate-500   p-1 w-full  h-10 rounded-xl">
    <slot />
    <div class="absolute text-nowrap left-full -ml-2 top-1/2 -translate-y-1/2 z-40 bg-zinc-900 shadow-2xl py-1 px-2 rounded-md border border-zinc-800 text-slate-400 text-sm 
                scale-0 opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100 group-hover:delay-100">
        {text}
    </div>
</button>
