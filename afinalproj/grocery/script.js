/* code based off of a previous day. ai used to help identify bugs bc it was not origionally working*/

const form = document.getElementById("checklist-form");
const itemInput = document.getElementById("item-input");
const checklist = document.getElementById("checklist");


form.addEventListener("submit", function(event) {
   
    event.preventDefault();

    
    const item = itemInput.value.trim();

    
    if (item === "") {
        return;
    }

    const listItem = document.createElement("li");

    listItem.textContent = item;

    checklist.appendChild(listItem);

    itemInput.value = "";

    itemInput.focus();
});


