"use strict"
const app = document.querySelector("#app");
const items = document.createElement("ul");
items.classList.add("items");
items.id = "items";
app.appendChild(items);


// hue_slider = document.querySelector("#hue-slider");
// hue_slider.oninput = e => {
// 	e.preventDefault();
// 	document.documentElement.style.setProperty("--hue", hue_slider.value + "deg");
// 	document.querySelector("#hue-val").textContent = hue_slider.value + "deg";
// };


window.onpaste = (e) => {
    const data = e.clipboardData.getData("text/plain");
    data.split("\n").forEach(line => {
	insert_elem_with(line);
    });
    save_items();
}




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
    for (const li of items.children) {
	const text = li.querySelector("span");
	state[text.textContent] = li.classList.contains("checked");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function load_items() {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    for (const p in state){
	let elem = add_item_with_name(p, items);
	if (state[p]) {
	    elem.classList.add("checked");
	}
    }
}

function insert_elem_with(text)
{
    const name = text.trim();
    if (!name) return;
    const existing = [...items.children].find(li => li.querySelector("span").textContent === name);
    if (existing) {
	existing.classList.remove("checked");
    } else {
	add_item_with_name(name, items);
    }
    save_items();
}

const add_elem = document.querySelector("#add_item");
const add_new_prod = e => {
    const text = e.target.value;
    insert_elem_with(text);
    e.target.value = "";
}

      

add_elem.onchange = add_new_prod;

load_items();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
