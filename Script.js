let total = 0;

function addExpense() {
    let expense = Number(document.getElementById("expense").value);

    total = total + expense;

    document.getElementById("total").textContent = total;

    document.getElementById("expense").value = "";
}