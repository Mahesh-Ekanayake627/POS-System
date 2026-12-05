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
    document.getElementById("subtotal").innerText =
        "Rs. " + subtotal.toFixed(2);

    document.getElementById("total").innerText =
        "Rs. " + subtotal.toFixed(2);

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

// Add customer to table
let customerArray = [];

function addCustomer() {

    // Get Customer Details
    let customerName = document.getElementById("customerName").value;
    let customerPhone = document.getElementById("customerPhone").value;
    let customerEmail = document.getElementById("customerEmail").value;

    // Add Customer Object to Array
    customerArray.push({
        name: customerName,
        phone: customerPhone,
        email: customerEmail
    });

    // Get Table Body
    let tableBody = document.getElementById("customerTableBody");

    // Get New Customer Number
    let customerNumber = tableBody.rows.length + 1;

    // Add Customer to Table
    tableBody.innerHTML += `
        <tr>
            <td>${String(customerNumber).padStart(2, "0")}</td>

            <td>
                <div class="customer-info">
                    <span>${customerName}</span>
                </div>
            </td>

            <td>${customerPhone}</td>

            <td>${customerEmail}</td>

            <td>
                <button class="btn btn-edit">
                    <i class="bi bi-pencil-square"></i>
                </button>

                <button class="btn btn-delete">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `;

    // Clear Form
    document.getElementById("customerForm").reset();

    // Close Modal
    let modalElement = document.getElementById("addCustomerModal");
    let modal = bootstrap.Modal.getInstance(modalElement);

    modal.hide();

}