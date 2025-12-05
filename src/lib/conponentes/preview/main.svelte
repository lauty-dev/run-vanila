<script>
    import { web_compilada } from "$lib/compilador"
web_compilada.subscribe((val) => {
    console.log(val)
})
</script>
<iframe srcdoc="{$web_compilada}" title="navegador" width="100%" height="100%"></iframe>