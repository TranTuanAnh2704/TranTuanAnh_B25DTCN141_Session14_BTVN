      
// Dom

// Element
// Atr
// Text

console.log({ document });

// Element : Các thẻ

// Cách truy xuất
// - Cách lấy các cái thẻ trong js


let item_01 = document.getElementById("item_01");
console.log(item_01);

let ulElement = document.getElementById("list");
console.log(ulElement);

let listItemelement = document.getElementsByClassName("item");
console.log(listItemelement);

console.log(listItemelement.length);

console.log(Array.from(listItemelement));


Array.from(listItemelement).forEach(element => {
    console.log(element.innerText);
    
});


let listTagname = document.getElementsByTagName("ul");
console.log(listTagname[0]);

let firstElement= document.querySelector("#item_01")
console.log(firstElement);

let listItemselecterallquery = document.querySelectorAll("#item");
console.log(listItemselecterallquery);

let listElement = document.getElementById("list");

console.log(listElement.innerText);
console.log(listElement.innerHTML);
console.log(listElement.textContent);

let Itemblabla = document.querySelectorAll("#item_01")[0];
Itemblabla.innerText="Xem phim";


console.log(Itemblabla.classList);


// thẻ.style,thuộc tính
Itemblabla.classList.add("delete");
Itemblabla.classList.remove("itemv1");
console.log(Itemblabla.classList.contains("delete"));
Itemblabla.classList.toggle("firstelement")

Itemblabla.style.color = "blue"

    