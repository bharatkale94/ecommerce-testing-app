// ========================================
// LOGIN
// ========================================

const loginForm =
    document.getElementById('loginForm');


if (loginForm) {

    loginForm.addEventListener(
        'submit',
        async function (event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    'loginEmail'
                ).value.trim();


            const password =
                document.getElementById(
                    'loginPassword'
                ).value;


            try {

                const response =
                    await fetch(
                        'http://localhost:3000/api/auth/login',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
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
                    document.getElementById(
                        'loginMessage'
                    );


                if (!response.ok) {

                    loginMessage.textContent =
                        result.message;

                    return;
                }


                loginMessage.textContent =
                    `Welcome ${result.customer.first_name}! Login successful.`;


                // Move to Products page

                window.location.href =
                    'products.html';


            } catch (error) {

                console.error(
                    'Login failed:',
                    error
                );


                document.getElementById(
                    'loginMessage'
                ).textContent =
                    'Unable to connect to the server';
            }
        }
    );
}


// ========================================
// SIGN UP
// ========================================

const registerForm =
    document.getElementById('registerForm');


if (registerForm) {

    registerForm.addEventListener(
        'submit',
        async function (event) {

            event.preventDefault();


            const firstName =
                document.getElementById(
                    'registerFirstName'
                ).value.trim();


            const lastName =
                document.getElementById(
                    'registerLastName'
                ).value.trim();


            const email =
                document.getElementById(
                    'registerEmail'
                ).value.trim();


            const phone =
                document.getElementById(
                    'registerPhone'
                ).value.trim();


            const password =
                document.getElementById(
                    'registerPassword'
                ).value;


            try {

                const response =
                    await fetch(
                        'http://localhost:3000/api/auth/register',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body: JSON.stringify({
                                first_name:
                                    firstName,

                                last_name:
                                    lastName,

                                email:
                                    email,

                                phone:
                                    phone,

                                password:
                                    password
                            })
                        }
                    );


                const result =
                    await response.json();


                const registerMessage =
                    document.getElementById(
                        'registerMessage'
                    );


                if (!response.ok) {

                    registerMessage.textContent =
                        result.message;

                    return;
                }


                registerMessage.textContent =
                    result.message;


                registerForm.reset();


                // Redirect to Login

                setTimeout(
                    function () {

                        window.location.href =
                            'index.html';

                    },
                    1000
                );


            } catch (error) {

                console.error(
                    'Registration failed:',
                    error
                );


                document.getElementById(
                    'registerMessage'
                ).textContent =
                    'Unable to connect to the server';
            }
        }
    );
}