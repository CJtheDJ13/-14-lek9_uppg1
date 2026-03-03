// document.body.style.background("blue");

// let rub = document.querySelector("h1") ;
// rub.textContent="Hahahhaahah";

// let text = document.createElement("p");
// text.textContent="ny text";

// let main = document.querySelector("main");
// main.append(text);

let saken = document.querySelector("#sak");
let ul = document.querySelector("ul");

function add()
{
    let text = saken.value ;
    let li = document.createElement("li");
    li.textContent=text;
    ul.append(li);
}