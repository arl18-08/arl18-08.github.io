const checklist = document.getElementById("checklist");
const checklistForm = document.getElementById("checklist-form");
const itemInput = document.getElementById("item-input");


function displayItems() {

    checklist.innerHTML = "";
    checklistItems.forEach(function(item) {
        const listItem = document.createElement("li");

        listItem.textContent = item;

        checklist.appendChild(listItem);
});
}



checklistForm.addEventListener("submit", function(event) {
event.preventDefault();


const newItem = itemInput.value.trim();


if (newItem !== "") {
    checklistItems.push(newItem);

    
    displayItems();

    
    itemInput.value = "";

    
    itemInput.focus();
}


});


displayItems();