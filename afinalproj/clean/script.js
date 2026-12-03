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

let counter = 0

function start() {
    const list = document.getElementById("list");

    for(let i=0; i< items.length; i++);
    {
        const li= document.createElement("li");
        const span = document.createElement("span");
        span.innerText= " " + items[i];
        
       li.addEventListener ('click', (event) => {
        console.log("hello");
        if(span.style.textDecoration === "line-through")
        {
            span.style.textDecoration = "none";
            counter --;
        }
        else {
            span.style.textDecoration = "line-through";
            counter ++;
        }
        
        if(counter == items.length)
        {
            toggleText("message");
        }

       }
    
    );
    
    };

        li.appendChild(span);
        list.appendChild(li);
}







 /* logic from cook*/

 function toggleText(id) {
    const box = document.getElementById(id);

    box.classList.toggle("show");
}