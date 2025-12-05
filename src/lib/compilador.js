
import { writable, get } from "svelte/store"

export let web_compilada = writable("")

export function compile(html, css, js) {

    let result = html + "<style>" + css + "</style>" + "<script>" + js + "</script>"
    web_compilada.set(result)

}
