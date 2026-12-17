const categorySelect = document.getElementById("category");

const otherCategoryGroup = document.getElementById("other-category-group");

categorySelect.addEventListener("change", function() {

    if (categorySelect.value === "other") {
        otherCategoryGroup.hidden = false;
    } 
    else {
        otherCategoryGroup.hidden = true;
    }

});

const transactionForm = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");
transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const type = document.getElementById("type").value;
    const description = document.getElementById("description").value;
    const category = document.getElementById("category").value;
    const amount = document.getElementById("amount").value;
    const date = document.getElementById("date").value;
    const newTransaction = document.createElement("li");

    newTransaction.classList.add(type);
    newTransaction.innerHTML = `
    <div class="transaction-details">
        <strong>${description}</strong>
        <small>Category: ${category}</small>
        <small>${date}</small>
    </div>

    <span class="transaction-amount">
        ${type === "income" ? "+" : "-"} Rs. ${amount}
    </span>
`;

    transactionList.appendChild(newTransaction);

    console.log(type);
    console.log(description);
    console.log(category);
    console.log(amount);
    console.log(date);

});


