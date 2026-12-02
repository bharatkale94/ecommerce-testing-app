// ========================================
// SIGN UP
// ========================================

const registerForm =
    document.getElementById('registerForm');


registerForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();

        const firstName =
            document.getElementById('registerFirstName').value.trim();

        const lastName =
            document.getElementById('registerLastName').value.trim();

        const email =
            document.getElementById('registerEmail').value.trim();

        const phone =
            document.getElementById('registerPhone').value.trim();

        const password =
            document.getElementById('registerPassword').value;


        try {

            const response = await fetch(
                'http://localhost:3000/api/auth/register',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({
                        first_name: firstName,
                        last_name: lastName,
                        email: email,
                        phone: phone,
                        password: password
                    })
                }
            );


            const result =
                await response.json();


            if (!response.ok) {

                alert(result.message);

                return;
            }


            alert(result.message);


            registerForm.reset();


            // Refresh customer list
            loadCustomers();


        } catch (error) {

            console.error(
                'Registration failed:',
                error
            );

            alert(
                'Unable to connect to the server'
            );
        }
    }
);

// ========================================
// LOGIN
// ========================================

const loginForm =
    document.getElementById('loginForm');


loginForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();

        const email =
            document.getElementById('loginEmail').value.trim();

        const password =
            document.getElementById('loginPassword').value;


        try {

            const response = await fetch(
                'http://localhost:3000/api/auth/login',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    credentials: 'include',

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );


            const result =
                await response.json();


            const loginMessage =
                document.getElementById('loginMessage');


            if (!response.ok) {

                loginMessage.textContent =
                    result.message;

                return;
            }


            loginMessage.textContent =
                `Welcome ${result.customer.first_name}! Login successful.`;

            console.log(
                'Logged-in Customer:',
                result.customer
            );

            document.getElementById(
    'loggedInUser'
).textContent =
    `Logged in as: ${result.customer.first_name} ${result.customer.last_name} (${result.customer.email})`;


            loginForm.reset();


        } catch (error) {

            console.error(
                'Login failed:',
                error
            );

            alert(
                'Unable to connect to the server'
            );
        }
    }
);

// ========================================
// CHECK CURRENT LOGGED-IN USER
// ========================================

async function checkLoggedInUser() {

    try {

        const response = await fetch(
            'http://localhost:3000/api/auth/me',
            {
                method: 'GET',
                credentials: 'include'
            }
        );


        const result =
            await response.json();


        const loggedInUser =
            document.getElementById('loggedInUser');


        if (!response.ok) {

            loggedInUser.textContent =
                'No user is currently logged in.';

            return;
        }


        const customer =
            result.customer;


        loggedInUser.textContent =
            `Logged in as: ${customer.first_name} ${customer.last_name} (${customer.email})`;


        console.log(
            'Current Logged-in Customer:',
            customer
        );


    } catch (error) {

        console.error(
            'Failed to check login status:',
            error
        );
    }
}


// ========================================
// LOGOUT
// ========================================

const logoutButton =
    document.getElementById('logoutButton');


logoutButton.addEventListener(
    'click',
    async function () {

        try {

            const response = await fetch(
                'http://localhost:3000/api/auth/logout',
                {
                    method: 'POST',
                    credentials: 'include'
                }
            );


            const result =
                await response.json();


            if (!response.ok) {

                alert(result.message);

                return;
            }


            alert(result.message);


            document.getElementById(
                'loggedInUser'
            ).textContent =
                'No user is currently logged in.';


            document.getElementById(
                'loginMessage'
            ).textContent =
                '';


        } catch (error) {

            console.error(
                'Logout failed:',
                error
            );

            alert(
                'Unable to connect to the server'
            );
        }
    }
);


// Check login status when page loads

checkLoggedInUser();

const customerForm =
    document.getElementById('customerForm');

customerForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();

        const customerId =
            document.getElementById('customerId').value;

        const customer = {

            first_name:
                document.getElementById('firstName').value,

            last_name:
                document.getElementById('lastName').value,

            email:
                document.getElementById('email').value,

            phone:
                document.getElementById('phone').value,

            address:
                document.getElementById('address').value,

            city:
                document.getElementById('city').value,

            state:
                document.getElementById('state').value,

            pincode:
                document.getElementById('pincode').value
        };

        console.log('Customer Object:');
        console.log(customer);

        let response;

        if (customerId) {

            // UPDATE CUSTOMER

            response = await fetch(
                `http://localhost:3000/api/customers/${customerId}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify(customer)
                }
            );

        } else {

            // ADD CUSTOMER

            customer.password =
                document.getElementById('password').value;

            response = await fetch(
                'http://localhost:3000/api/customers',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify(customer)
                }
            );
        }

        const result =
            await response.json();

        console.log('Customer API Response:');
        console.log(result);

        if (response.ok) {

            alert(result.message);

            customerForm.reset();

            document.getElementById('customerId').value = '';

            document.getElementById(
                'customerSubmitButton'
            ).textContent = 'Add Customer';

            loadCustomers();

        } else {

            alert(result.message);
        }
    }
);


async function loadCustomers() {

    try {

        const response = await fetch(
            'http://localhost:3000/api/customers'
        );

        const customers =
            await response.json();

        const table =
            document.getElementById('customerTable');

        table.innerHTML = '';

        customers.forEach(function (customer) {

            const row = `
    <tr>

        <td>
            ${customer.customer_id}
        </td>

        <td>
            ${customer.first_name}
            ${customer.last_name}
        </td>

        <td>
            ${customer.email}
        </td>

        <td>
            ${customer.phone}
        </td>

        <td>
            ${customer.city || ''}
        </td>

        <td>
            ${customer.state || ''}
        </td>

        <td>

    <button
        onclick="editCustomer(${customer.customer_id})">
        Update
    </button>

    <button
        onclick="deleteCustomer(${customer.customer_id})">
        Delete
    </button>

</td>

    </tr>
`;

            table.innerHTML += row;

        });

    } catch (error) {

        console.error(
            'Failed to load customers:',
            error
        );
    }
}


loadCustomers();

async function editCustomer(customerId) {

    try {

        const response = await fetch(
            'http://localhost:3000/api/customers'
        );

        const customers =
            await response.json();

        const customer =
            customers.find(function (customer) {
                return customer.customer_id === customerId;
            });

        if (!customer) {

            alert('Customer not found');

            return;
        }

        document.getElementById('customerId').value =
            customer.customer_id;

        document.getElementById('firstName').value =
            customer.first_name;

        document.getElementById('lastName').value =
            customer.last_name;

        document.getElementById('email').value =
            customer.email;

        document.getElementById('phone').value =
            customer.phone;

        document.getElementById('address').value =
            customer.address || '';

        document.getElementById('city').value =
            customer.city || '';

        document.getElementById('state').value =
            customer.state || '';

        document.getElementById('pincode').value =
            customer.pincode || '';

        document.getElementById('customerSubmitButton')
            .textContent = 'Update Customer';

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (error) {

        console.error(
            'Failed to load customer:',
            error
        );
    }
}

async function deleteCustomer(customerId) {

    const confirmDelete =
        confirm(
            'Are you sure you want to delete this customer?'
        );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:3000/api/customers/${customerId}`,
            {
                method: 'DELETE'
            }
        );

        const result =
            await response.json();

        console.log('Delete Customer API Response:');
        console.log(result);

        if (response.ok) {

            alert(result.message);

            loadCustomers();

        } else {

            alert(result.message);
        }

    } catch (error) {

        console.error(
            'Failed to delete customer:',
            error
        );

        alert(
            'Failed to delete customer'
        );
    }
}


const categoryForm =
    document.getElementById('categoryForm');

categoryForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();

        const categoryId =
            document.getElementById('categoryId').value;

        const category = {

            category_name:
                document.getElementById('categoryName').value,

            description:
                document.getElementById('categoryDescription').value
        };

        console.log('Category Object:');
        console.log(category);

        let response;

        if (categoryId) {

            // UPDATE

            response = await fetch(
                `http://localhost:3000/api/categories/${categoryId}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify(category)
                }
            );

        } else {

            // ADD

            response = await fetch(
                'http://localhost:3000/api/categories',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify(category)
                }
            );
        }

        const result =
            await response.json();

        console.log('Category API Response:');
        console.log(result);

        if (response.ok) {

            alert(result.message);

            categoryForm.reset();

            document.getElementById('categoryId').value = '';

            document.getElementById(
                'categorySubmitButton'
            ).textContent = 'Add Category';

            loadCategories();

        } else {

            alert(result.message);
        }
    }
);


async function loadCategories() {

    try {

        const response = await fetch(
            'http://localhost:3000/api/categories'
        );

        const categories =
            await response.json();

        const table =
            document.getElementById('categoryTable');

        table.innerHTML = '';

        categories.forEach(function (category) {

           const row = `
    <tr>

        <td>
            ${category.category_id}
        </td>

        <td>
            ${category.category_name}
        </td>

        <td>
            ${category.description || ''}
        </td>

        <td>

            <button
                onclick="editCategory(${category.category_id})">
                Update
            </button>

            <button
                onclick="deleteCategory(${category.category_id})">
                Delete
            </button>

        </td>

    </tr>
`;

            table.innerHTML += row;
        });

    } catch (error) {

        console.error(
            'Failed to load categories:',
            error
        );
    }
}


loadCategories();

async function editCategory(categoryId) {

    try {

        const response = await fetch(
            'http://localhost:3000/api/categories'
        );

        const categories =
            await response.json();

        const category =
            categories.find(function (category) {

                return category.category_id === categoryId;

            });

        if (!category) {

            alert('Category not found');

            return;
        }

        document.getElementById('categoryId').value =
            category.category_id;

        document.getElementById('categoryName').value =
            category.category_name;

        document.getElementById('categoryDescription').value =
            category.description || '';

        document.getElementById(
            'categorySubmitButton'
        ).textContent = 'Update Category';

        window.scrollTo({
            top: document.getElementById('categoryForm').offsetTop,
            behavior: 'smooth'
        });

    } catch (error) {

        console.error(
            'Failed to load category:',
            error
        );
    }
}

async function deleteCategory(categoryId) {

    const confirmDelete =
        confirm(
            'Are you sure you want to delete this category?'
        );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:3000/api/categories/${categoryId}`,
            {
                method: 'DELETE'
            }
        );

        const result =
            await response.json();

        console.log('Delete Category API Response:');
        console.log(result);

        if (response.ok) {

            alert(result.message);

            loadCategories();

        } else {

            alert(result.message);
        }

    } catch (error) {

        console.error(
            'Failed to delete category:',
            error
        );

        alert('Failed to delete category');
    }
}

const productSearch =
    document.getElementById('productSearch');

const searchProductButton =
    document.getElementById('searchProductButton');

const clearProductButton =
    document.getElementById('clearProductButton');


async function loadProducts(search = '') {

    try {

        const response = await fetch(
            `http://localhost:3000/api/products?search=${encodeURIComponent(search)}`
        );

        const products =
            await response.json();

        console.log('Products API Response:');
        console.log(products);

        const table =
            document.getElementById('productTable');

        table.innerHTML = '';

        products.forEach(function (product) {

const row = `
    <tr>

        <td>
            ${product.product_id}
        </td>

        <td>
            ${product.product_name}
        </td>

        <td>
            ${product.description || ''}
        </td>

        <td>
            ${product.category_name}
        </td>

        <td>
            ${product.price}
        </td>

        <td>
            ${product.stock_quantity}
        </td>

        <td>
            ${product.status}
        </td>

        <td>

            <button
                type="button"
                onclick="addToCart(${product.product_id})">
                Add to Cart
            </button>

        </td>

    </tr>
`;

            table.innerHTML += row;
        });

    } catch (error) {

        console.error(
            'Failed to load products:',
            error
        );
    }
}

// ========================================
// ADD PRODUCT TO CART
// ========================================

async function addToCart(productId) {

    try {

        const response = await fetch(
            'http://localhost:3000/api/cart/add',
            {
                method: 'POST',

                credentials: 'include',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    product_id: productId,
                    quantity: 1
                })
            }
        );


        const result =
            await response.json();


        if (!response.ok) {

            alert(result.message);

            return;
        }


        alert(
            `${result.product_name} added to cart`
        );

        loadCart();


        console.log(
            'Add to Cart Response:',
            result
        );


    } catch (error) {

        console.error(
            'Add to cart failed:',
            error
        );

        alert(
            'Unable to connect to the server'
        );
    }
}


// Search button
searchProductButton.addEventListener(
    'click',
    function () {

        const searchValue =
            productSearch.value.trim();

        loadProducts(searchValue);
    }
);


// Clear button
clearProductButton.addEventListener(
    'click',
    function () {

        productSearch.value = '';

        loadProducts();
    }
);


// Load all products when page opens
loadProducts();

// ========================================
// LOAD CURRENT CUSTOMER CART
// ========================================

async function loadCart() {

    try {

        const response = await fetch(
            'http://localhost:3000/api/cart',
            {
                method: 'GET',
                credentials: 'include'
            }
        );


        const result =
            await response.json();


        const table =
            document.getElementById('cartTable');

        const cartTotal =
            document.getElementById('cartTotal');


        table.innerHTML = '';

        cartTotal.textContent = '0.00';


        if (!response.ok) {

            table.innerHTML = `
                <tr>
                    <td colspan="5">
                        ${result.message}
                    </td>
                </tr>
            `;

            return;
        }


        let total = 0;


        if (result.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="5">
                        Your cart is empty.
                    </td>
                </tr>
            `;

            return;
        }


        result.forEach(function (item) {

            const itemTotal =
                Number(item.item_total);


            total += itemTotal;


            const row = `
                <tr>

                    <td>
                        ${item.product_name}
                    </td>

                    <td>
                        ${item.quantity}
                    </td>

                    <td>
                        ${item.unit_price}
                    </td>

                    <td>
                        ${itemTotal.toFixed(2)}
                    </td>

                    <td>

                        <button
                            type="button"
                            onclick="removeFromCart(${item.cart_item_id})">
                            Remove
                        </button>

                    </td>

                </tr>
            `;


            table.innerHTML += row;
        });


        cartTotal.textContent =
            total.toFixed(2);


    } catch (error) {

        console.error(
            'Failed to load cart:',
            error
        );
    }
}


// ========================================
// REMOVE PRODUCT FROM CART
// ========================================

async function removeFromCart(cartItemId) {

    try {

        const response = await fetch(
            `http://localhost:3000/api/cart/remove/${cartItemId}`,
            {
                method: 'DELETE',
                credentials: 'include'
            }
        );


        const result =
            await response.json();


        if (!response.ok) {

            alert(result.message);

            return;
        }


        alert(result.message);


        // Refresh cart after removal

        loadCart();


    } catch (error) {

        console.error(
            'Failed to remove cart item:',
            error
        );

        alert(
            'Unable to connect to the server'
        );
    }
}


// ========================================
// REFRESH CART BUTTON
// ========================================

document.getElementById(
    'refreshCartButton'
).addEventListener(
    'click',
    function () {

        loadCart();
    }
);