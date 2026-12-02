// ========================================
// CHECK LOGIN
// ========================================

async function checkLoggedInUser() {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/auth/me',
                {
                    credentials: 'include'
                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            window.location.href =
                'index.html';

            return;
        }


        const customer =
            result.customer;


        document.getElementById(
            'loggedInUser'
        ).textContent =
            `Logged in as: ${customer.first_name} ${customer.last_name} (${customer.email})`;


    } catch (error) {

        console.error(
            'Login check failed:',
            error
        );


        window.location.href =
            'index.html';
    }
}


// ========================================
// LOAD PRODUCTS
// ========================================

async function loadProducts(search = '') {

    try {

        const response =
            await fetch(
                `http://localhost:3000/api/products?search=${encodeURIComponent(search)}`
            );


        const products =
            await response.json();


        const table =
            document.getElementById(
                'productTable'
            );


        table.innerHTML = '';


        products.forEach(
            function (product) {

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
            }
        );


    } catch (error) {

        console.error(
            'Failed to load products:',
            error
        );
    }
}


// ========================================
// ADD TO CART
// ========================================

async function addToCart(productId) {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/cart/add',
                {
                    method: 'POST',

                    credentials: 'include',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify({
                        product_id:
                            productId,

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


// ========================================
// SEARCH
// ========================================

document.getElementById(
    'searchProductButton'
).addEventListener(
    'click',
    function () {

        const searchValue =
            document.getElementById(
                'productSearch'
            ).value.trim();


        loadProducts(searchValue);
    }
);


// ========================================
// CLEAR SEARCH
// ========================================

document.getElementById(
    'clearProductButton'
).addEventListener(
    'click',
    function () {

        document.getElementById(
            'productSearch'
        ).value = '';


        loadProducts();
    }
);


// ========================================
// LOGOUT
// ========================================

document.getElementById(
    'logoutButton'
).addEventListener(
    'click',
    async function () {

        try {

            const response =
                await fetch(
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


            window.location.href =
                'index.html';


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


// ========================================
// PAGE LOAD
// ========================================

checkLoggedInUser();

loadProducts();