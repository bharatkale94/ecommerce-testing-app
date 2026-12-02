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
// LOAD CART
// ========================================

async function loadCart() {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/cart',
                {
                    credentials: 'include'
                }
            );


        const result =
            await response.json();


        const table =
            document.getElementById(
                'cartTable'
            );


        const cartTotal =
            document.getElementById(
                'cartTotal'
            );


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


        let total = 0;


        result.forEach(
            function (item) {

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
            }
        );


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
// REMOVE FROM CART
// ========================================

async function removeFromCart(cartItemId) {

    try {

        const response =
            await fetch(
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


        alert(
            result.message
        );


        loadCart();


    } catch (error) {

        console.error(
            'Remove from cart failed:',
            error
        );


        alert(
            'Unable to connect to the server'
        );
    }
}


// ========================================
// REFRESH CART
// ========================================

document.getElementById(
    'refreshCartButton'
).addEventListener(
    'click',
    function () {

        loadCart();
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

                alert(
                    result.message
                );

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

loadCart();