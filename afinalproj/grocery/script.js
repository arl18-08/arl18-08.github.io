
// Get the form and checklist elements
const form = document.getElementById("checklist-form");
const itemInput = document.getElementById("item-input");
const checklist = document.getElementById("checklist");

// Listen for form submission
form.addEventListener("submit", function(event) {
    // Prevent the page from refreshing
    event.preventDefault();

    // Get the user's input
    const item = itemInput.value.trim();

    // Make sure the input is not empty
    if (item === "") {
        return;
    }

    // Create a new list item
    const listItem = document.createElement("li");

    // Add the grocery item to the list
    listItem.textContent = item;

    // Add the list item to the checklist
    checklist.appendChild(listItem);

    // Clear the input field
    itemInput.value = "";

    // Put the cursor back in the input field
    itemInput.focus();
});


