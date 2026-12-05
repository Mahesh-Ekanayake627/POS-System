let orderArray = [];
function addToOrder(button) {
    let card = button.closest(".product-card");
    let productName = card.dataset.name;
    let productPrice = Number(card.dataset.price);

    let existingProduct = orderArray.find(
        item => item.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        orderArray.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    addToOrderDisplay();
}


function addToOrderDisplay() {
    let orderItems = document.getElementById("orderItems");
    if (!orderItems) {
        return;
    }
    orderItems.innerHTML = "";
    let subtotal = 0;
    orderArray.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        orderItems.innerHTML += `
            <div class="d-flex justify-content-between align-items-center border-bottom py-3">
                <div>
                    <h6 class="fw-bold mb-1">${item.name}</h6>
                    <small class="text-muted">
                        Rs. ${item.price.toFixed(2)}
                    </small>
                    <div class="mt-2 d-flex align-items-center gap-2">

                        <button class="btn btn-sm btn-light"
                            onclick="changeQuantity(${index}, -1)">
                            <i class="bi bi-dash"></i>
                        </button>
                        <span>${item.quantity}</span>

                        <button class="btn btn-sm btn-light"
                            onclick="changeQuantity(${index}, 1)">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                </div>

                <div class="text-end">
                    <h6 class="fw-bold">
                        Rs. ${itemTotal.toFixed(2)}
                    </h6>
                    <button class="btn btn-sm text-danger"
                        onclick="removeOrderItem(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    if (orderArray.length === 0) {
        orderItems.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="bi bi-cart3 fs-1"></i>
                <p class="mt-2 mb-0">No items added yet</p>
            </div>
        `;
    }

    let subtotalElement = document.getElementById("subtotal");
    let totalElement = document.getElementById("total");
    if (subtotalElement) {
        subtotalElement.innerText = "Rs. " + subtotal.toFixed(2);
    }
    if (totalElement) {
        totalElement.innerText = "Rs. " + subtotal.toFixed(2);
    }
}


function changeQuantity(index, amount) {
    orderArray[index].quantity += amount;

    if (orderArray[index].quantity <= 0) {
        orderArray.splice(index, 1);
    }
    addToOrderDisplay();
}


function removeOrderItem(index) {
    orderArray.splice(index, 1);
    addToOrderDisplay();
}


addToOrderDisplay();
// Customer Array
let customerArray = [
    {
        name: "Kasun Perera",
        phone: "077 123 4567",
        email: "kasun@gmail.com"
    },
    {
        name: "Nimal Silva",
        phone: "071 123 4567",
        email: "nimal@gmail.com"
    },
    {
        name: "Amal Fernando",
        phone: "075 123 4567",
        email: "amal@gmail.com"
    }
];

// Display Customers
function displayCustomers(searchText = "") {

    let tableBody = document.getElementById("customerTableBody");
    if (!tableBody) {
        return;
    }
    tableBody.innerHTML = "";

    customerArray.forEach((customer, index) => {
        let name = customer.name.toLowerCase();
        let phone = customer.phone.toLowerCase();
        if (
            name.includes(searchText.toLowerCase()) ||
            phone.includes(searchText.toLowerCase())
        ) {
            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${String(index + 1).padStart(2, "0")}</td>
                <td>
                    <div class="customer-info">
                        <span></span>
                    </div>
                </td>
                <td></td>
                <td></td>
                <td>
                    <button class="btn btn-edit">
                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button class="btn btn-delete">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            `;
            row.querySelector(".customer-info span").textContent = customer.name;
            row.children[2].textContent = customer.phone;
            row.children[3].textContent = customer.email;

            // Delete Button
            row.querySelector(".btn-delete").addEventListener("click", function() {
                deleteCustomer(index);
            });
            tableBody.appendChild(row);
        }
    });
}


// Add Customer
function addCustomer() {
    let customerName = document.getElementById("customerName").value;
    let customerPhone = document.getElementById("customerPhone").value;
    let customerEmail = document.getElementById("customerEmail").value;

    customerArray.push({
        name: customerName,
        phone: customerPhone,
        email: customerEmail
    });
    displayCustomers();

    document.getElementById("customerForm").reset();
    let modalElement = document.getElementById("addCustomerModal");
    let modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();

}

// Delete cus
function deleteCustomer(index) {
    customerArray.splice(index, 1);
    let searchInput = document.getElementById("customerSearch");
    let searchText = searchInput ? searchInput.value : "";
    displayCustomers(searchText);
}

// Search cus
let searchInput = document.getElementById("customerSearch");
if (searchInput) {
    searchInput.addEventListener("input", function() {
        let searchText = this.value;
        displayCustomers(searchText);
    });

}

// Customer Form Submit
let customerForm = document.getElementById("customerForm");
if (customerForm) {
    customerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        addCustomer();
    });
}
displayCustomers();
