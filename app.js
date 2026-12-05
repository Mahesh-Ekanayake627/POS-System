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
                <p class="mt-2 mb-0">
                    No items added yet
                </p>
            </div>
        `;

    }

    let subtotalElement = document.getElementById("subtotal");
    if (subtotalElement) {
        subtotalElement.innerText = "Rs. " + subtotal.toFixed(2);
    }

    let totalElement = document.getElementById("total");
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

let placeOrderBtn = document.getElementById("placeOrderBtn");

if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", function() {
        if (orderArray.length === 0) {
            alert("Please add products before placing the order!");
            return;
        }
        let orderTotal = 0;
        orderArray.forEach(item => {
            orderTotal += item.price * item.quantity;
        });

        let confirmOrder = confirm(
            "Are you sure you want to place this order?\n\nTotal: Rs. " +
            orderTotal.toFixed(2)
        );

        if (confirmOrder) {
            alert("Order placed successfully!");
            orderArray = [];
            addToOrderDisplay();
        }
    });
}

// add produbt
let addProductForm = document.getElementById("addProductForm");
if (addProductForm) {
    addProductForm.addEventListener("submit", function(event) {
        event.preventDefault();
        addProduct();
    });
}


function addProduct() {

    let productName = document.getElementById("productName").value;
    let productPrice = Number(document.getElementById("productPrice").value);
    let productStock = Number(document.getElementById("productStock").value);
    let productImage = document.getElementById("productImage").value;

    if (
        productName === "" ||
        productPrice <= 0 ||
        productStock < 0
    ) {
        alert("Please enter valid product details!");
        return;
    }

    let productList = document.getElementById("productList");
    if (!productList) {
        return;
    }

    let productColumn = document.createElement("div");
    productColumn.className = "col-md-6 col-xl-3 mb-4";

    productColumn.innerHTML = `

        <div class="card product-card h-100">
            <img class="card-img-top product-image"
                 alt="Product Image">
            <div class="card-body">

                <h5 class="card-title product-title"></h5>
                <p class="card-text product-price"></p>
                <p class="text-muted product-stock"></p>
                <button class="btn btn-add w-100">
                    Add
                </button>
            </div>
        </div>
    `;

    let card = productColumn.querySelector(".product-card");
    card.dataset.name = productName;
    card.dataset.price = productPrice;

    productColumn.querySelector(".product-title").textContent =
        productName;

    productColumn.querySelector(".product-price").textContent =
        "Rs. " + productPrice.toFixed(2);

    productColumn.querySelector(".product-stock").textContent =
        "Stock: " + productStock;

    let image = productColumn.querySelector(".product-image");

    if (productImage !== "") {
        image.src = productImage;
    } else {

        image.src = "image/default-product.png";
    }


    let addButton = productColumn.querySelector(".btn-add");
    addButton.addEventListener("click", function() {
       addToOrder(this);
    });

    productList.appendChild(productColumn);
    addProductForm.reset();


    let modalElement = document.getElementById("addProductModal");
    if (modalElement) {
        let modal = bootstrap.Modal.getOrCreateInstance(modalElement);
        modal.hide();
    }

    alert("Product Added Successfully!");
}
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
        let search = searchText.toLowerCase();

        if (
            name.includes(search) ||
            phone.includes(search)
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
            // Set Customer Details
            row.querySelector(".customer-info span").textContent =
                customer.name;
            row.children[2].textContent = customer.phone;
            row.children[3].textContent = customer.email;

            // Delete B
            row.querySelector(".btn-delete").addEventListener("click", function() {

                deleteCustomer(index);

            });
            tableBody.appendChild(row);
        }
    });

}

// Add Customer
function addCustomer() {
    let customerName = document.getElementById("customerName").value.trim();
    let customerPhone = document.getElementById("customerPhone").value.trim();
    let customerEmail = document.getElementById("customerEmail").value.trim();

    // Validate
    if (
        customerName === "" ||
        customerPhone === "" ||
        customerEmail === ""
    ) {
        alert("Please fill all customer details!");
        return;
    }

    customerArray.push({
        name: customerName,
        phone: customerPhone,
        email: customerEmail
    });


    // Display Customers
    let searchInput = document.getElementById("customerSearch");
    let searchText = searchInput ? searchInput.value : "";
    displayCustomers(searchText);

    let customerForm = document.getElementById("customerForm");
    if (customerForm) {
        customerForm.reset();
    }

    let modalElement = document.getElementById("addCustomerModal");

    if (modalElement) {
        let modal = bootstrap.Modal.getOrCreateInstance(modalElement);
        modal.hide();

    }
    alert("Customer Added Successfully!");
}

// Delete Customer
function deleteCustomer(index) {

    let confirmDelete = confirm("Are you sure you want to delete this customer?");
    if (confirmDelete) {
        customerArray.splice(index, 1);
        let searchInput = document.getElementById("customerSearch");
        let searchText = searchInput ? searchInput.value : "";
        displayCustomers(searchText);

    }

}

// Search Customer
let searchInput = document.getElementById("customerSearch");
if (searchInput) {
    searchInput.addEventListener("input", function() {
        let searchText = this.value;
        displayCustomers(searchText);
    });

}

//customer form submt
let customerForm = document.getElementById("customerForm");
if (customerForm) {
    customerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        addCustomer();
    });
}

// Initial Customer Display
displayCustomers();
