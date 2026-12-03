const items= [
    "sweep the floors",
    "vacuum the carpet",
    "do the dishes",
    "take out the trash",
    "clean the bathroom",
    "scrub the toilet",
    "dust",
    "do the laundry",
];

function start() {
    const list = document.getElementById("list");

    for(let i=0; i< items.length; i++);
    {
        const li= document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.innerText= " " + items[i];

        checkbox.onchange= function() {
            if (checkbox.checked) {
             span.style.textDecoration = "line-through";
             } 
             else {
             span.style.textDecoration = "none";
             }   
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(li);
    }

}

if(checkbox.checked) {
    counter= counter + 1;
 }
 else {
    counter = counter - 1;
 }
