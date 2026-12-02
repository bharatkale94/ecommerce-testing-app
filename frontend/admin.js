// ========================================
// CUSTOMER ELEMENTS
// ========================================

const customerForm =
    document.getElementById('customerForm');

const customerSubmitButton =
    document.getElementById('customerSubmitButton');

const customerCancelButton =
    document.getElementById('customerCancelButton');


// ========================================
// LOAD CUSTOMERS
// ========================================

async function loadCustomers() {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/customers'
            );

        const customers =
            await response.json();


        const table =
            document.getElementById(
                'customerTable'
            );


        table.innerHTML = '';


        customers.forEach(
            function (customer) {

                const row = `
                    <tr>

                        <td>
                            ${customer.customer_id}
                        </td>

                        <td>
                            ${customer.first_name}
                        </td>

                        <td>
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
                                type="button"
                                onclick="editCustomer(${customer.customer_id})">

                                Update

                            </button>


                            <button
                                type="button"
                                onclick="deleteCustomer(${customer.customer_id})">

                                Delete

                            </button>

                        </td>

                    </tr>
                `;


                table.innerHTML += row;
            }
        );


    } catch (error) {

        console.error(
            'Failed to load customers:',
            error
        );
    }
}


// ========================================
// ADD / UPDATE CUSTOMER
// ========================================

customerForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();


        const customerId =
            document.getElementById(
                'customerId'
            ).value;


        const customerData = {

            first_name:
                document.getElementById(
                    'firstName'
                ).value.trim(),

            last_name:
                document.getElementById(
                    'lastName'
                ).value.trim(),

            email:
                document.getElementById(
                    'email'
                ).value.trim(),

            phone:
                document.getElementById(
                    'phone'
                ).value.trim(),

            address:
                document.getElementById(
                    'address'
                ).value.trim(),

            city:
                document.getElementById(
                    'city'
                ).value.trim(),

            state:
                document.getElementById(
                    'state'
                ).value.trim(),

            pincode:
                document.getElementById(
                    'pincode'
                ).value.trim()
        };


        try {

            let response;


            // UPDATE

            if (customerId) {

                response =
                    await fetch(
                        `http://localhost:3000/api/customers/${customerId}`,
                        {
                            method: 'PUT',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body:
                                JSON.stringify(
                                    customerData
                                )
                        }
                    );

            }

            // CREATE

            else {

                customerData.password =
                    document.getElementById(
                        'password'
                    ).value;


                response =
                    await fetch(
                        'http://localhost:3000/api/customers',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body:
                                JSON.stringify(
                                    customerData
                                )
                        }
                    );
            }


            const result =
                await response.json();


            if (!response.ok) {

                alert(result.message);

                return;
            }


            alert(result.message);


            resetCustomerForm();

            loadCustomers();


        } catch (error) {

            console.error(
                'Customer operation failed:',
                error
            );
        }
    }
);


// ========================================
// EDIT CUSTOMER
// ========================================

async function editCustomer(customerId) {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/customers'
            );


        const customers =
            await response.json();


        const customer =
            customers.find(
                function (item) {

                    return item.customer_id ===
                        customerId;
                }
            );


        if (!customer) {

            alert(
                'Customer not found'
            );

            return;
        }


        document.getElementById(
            'customerId'
        ).value =
            customer.customer_id;


        document.getElementById(
            'firstName'
        ).value =
            customer.first_name;


        document.getElementById(
            'lastName'
        ).value =
            customer.last_name;


        document.getElementById(
            'email'
        ).value =
            customer.email;


        document.getElementById(
            'phone'
        ).value =
            customer.phone;


        document.getElementById(
            'address'
        ).value =
            customer.address || '';


        document.getElementById(
            'city'
        ).value =
            customer.city || '';


        document.getElementById(
            'state'
        ).value =
            customer.state || '';


        document.getElementById(
            'pincode'
        ).value =
            customer.pincode || '';


        document.getElementById(
            'password'
        ).value = '';


        customerSubmitButton.textContent =
            'Update Customer';


    } catch (error) {

        console.error(
            'Failed to edit customer:',
            error
        );
    }
}


// ========================================
// DELETE CUSTOMER
// ========================================

async function deleteCustomer(customerId) {

    const confirmed =
        confirm(
            'Are you sure you want to delete this customer?'
        );


    if (!confirmed) {

        return;
    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/customers/${customerId}`,
                {
                    method: 'DELETE'
                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            alert(result.message);

            return;
        }


        alert(result.message);


        loadCustomers();


    } catch (error) {

        console.error(
            'Failed to delete customer:',
            error
        );
    }
}


// ========================================
// RESET CUSTOMER FORM
// ========================================

function resetCustomerForm() {

    customerForm.reset();


    document.getElementById(
        'customerId'
    ).value = '';


    customerSubmitButton.textContent =
        'Add Customer';
}


customerCancelButton.addEventListener(
    'click',
    resetCustomerForm
);


// ========================================
// CATEGORY ELEMENTS
// ========================================

const categoryForm =
    document.getElementById('categoryForm');

const categorySubmitButton =
    document.getElementById(
        'categorySubmitButton'
    );

const categoryCancelButton =
    document.getElementById(
        'categoryCancelButton'
    );


// ========================================
// LOAD CATEGORIES
// ========================================

async function loadCategories() {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/categories'
            );


        const categories =
            await response.json();


        const table =
            document.getElementById(
                'categoryTable'
            );


        table.innerHTML = '';


        categories.forEach(
            function (category) {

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
                                type="button"
                                onclick="editCategory(${category.category_id})">

                                Update

                            </button>


                            <button
                                type="button"
                                onclick="deleteCategory(${category.category_id})">

                                Delete

                            </button>

                        </td>

                    </tr>
                `;


                table.innerHTML += row;
            }
        );


    } catch (error) {

        console.error(
            'Failed to load categories:',
            error
        );
    }
}


// ========================================
// ADD / UPDATE CATEGORY
// ========================================

categoryForm.addEventListener(
    'submit',
    async function (event) {

        event.preventDefault();


        const categoryId =
            document.getElementById(
                'categoryId'
            ).value;


        const categoryData = {

            category_name:
                document.getElementById(
                    'categoryName'
                ).value.trim(),

            description:
                document.getElementById(
                    'categoryDescription'
                ).value.trim()
        };


        try {

            let response;


            if (categoryId) {

                response =
                    await fetch(
                        `http://localhost:3000/api/categories/${categoryId}`,
                        {
                            method: 'PUT',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body:
                                JSON.stringify(
                                    categoryData
                                )
                        }
                    );

            } else {

                response =
                    await fetch(
                        'http://localhost:3000/api/categories',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body:
                                JSON.stringify(
                                    categoryData
                                )
                        }
                    );
            }


            const result =
                await response.json();


            if (!response.ok) {

                alert(result.message);

                return;
            }


            alert(result.message);


            resetCategoryForm();

            loadCategories();


        } catch (error) {

            console.error(
                'Category operation failed:',
                error
            );
        }
    }
);


// ========================================
// EDIT CATEGORY
// ========================================

async function editCategory(categoryId) {

    try {

        const response =
            await fetch(
                'http://localhost:3000/api/categories'
            );


        const categories =
            await response.json();


        const category =
            categories.find(
                function (item) {

                    return item.category_id ===
                        categoryId;
                }
            );


        if (!category) {

            alert(
                'Category not found'
            );

            return;
        }


        document.getElementById(
            'categoryId'
        ).value =
            category.category_id;


        document.getElementById(
            'categoryName'
        ).value =
            category.category_name;


        document.getElementById(
            'categoryDescription'
        ).value =
            category.description || '';


        categorySubmitButton.textContent =
            'Update Category';


    } catch (error) {

        console.error(
            'Failed to edit category:',
            error
        );
    }
}


// ========================================
// DELETE CATEGORY
// ========================================

async function deleteCategory(categoryId) {

    const confirmed =
        confirm(
            'Are you sure you want to delete this category?'
        );


    if (!confirmed) {

        return;
    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/categories/${categoryId}`,
                {
                    method: 'DELETE'
                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            alert(result.message);

            return;
        }


        alert(result.message);


        loadCategories();


    } catch (error) {

        console.error(
            'Failed to delete category:',
            error
        );
    }
}


// ========================================
// RESET CATEGORY FORM
// ========================================

function resetCategoryForm() {

    categoryForm.reset();


    document.getElementById(
        'categoryId'
    ).value = '';


    categorySubmitButton.textContent =
        'Add Category';
}


categoryCancelButton.addEventListener(
    'click',
    resetCategoryForm
);


// ========================================
// PAGE LOAD
// ========================================

loadCustomers();

loadCategories();