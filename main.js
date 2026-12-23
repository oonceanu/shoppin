"use strict"
const app = document.querySelector("#app");


// hue_slider = document.querySelector("#hue-slider");
// hue_slider.oninput = e => {
// 	e.preventDefault();
// 	document.documentElement.style.setProperty("--hue", hue_slider.value + "deg");
// 	document.querySelector("#hue-val").textContent = hue_slider.value + "deg";
// };





function add_item_with_name(name, to_list) {
    const elem = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = name;

    text.onclick = (e)=>{
	elem.classList.toggle("checked");
	save_items();
    }
    
    const del_button = document.createElement("button");
    del_button.textContent = "🗑";
    del_button.onclick = e => {
	elem.remove();
	save_items();
	const popup = document.createElement("div");
	popup.classList.add("popup");
	popup.innerText = 'Element "' + elem.textContent + '" removed. UNDO? ⎌';
	app.appendChild(popup);
	const tmr = setTimeout(() => {
	    popup.remove();
	    clearTimeout(tmr);
	}, 10000);
	popup.onclick = e => {
	    add_item_with_name(name, to_list);
	    popup.remove();
	    clearTimeout(tmr);
	    save_items();
	}
    }

    elem.appendChild(del_button);
    elem.appendChild(text);
    to_list.appendChild(elem);
    return elem;
}


const STORAGE_KEY = "SHOPPING_LIST_ITEMS";
function save_items() {
    const state = {};
    const list = document.querySelector("ul");
    for (const li of list.children) {
	const text = li.querySelector("span");
	state[text.textContent] = li.classList.contains("checked");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function load_items() {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    const list = document.createElement("ul");
    for (const p in state){
	let elem = add_item_with_name(p, list);
	if (state[p]) {
	    elem.classList.add("checked");
	}
    }
    app.appendChild(list);
}


const add_elem = document.querySelector("#add_item");
const add_new_prod = e => {
    const name = e.target.value.trim();
    if (!name) return;
    let list = document.querySelector("ul");
    const existing = [...list.children].find(li => li.querySelector("span").textContent === name);
    if (existing) {
	existing.classList.remove("checked");
    } else {
	add_item_with_name(name, list);
    }
    save_items();
    e.target.value = "";
}

add_elem.onchange = add_new_prod;

load_items();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
