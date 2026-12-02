# Ecommerce Testing Application

A simple Ecommerce application developed for practical learning and testing of **UI, API, and MySQL database** concepts.

Students can use this application to practise:
- UI Testing
- API Testing using Postman
- Database Testing using MySQL
- End-to-end testing
- SQL queries and data validation

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL 8.0
- API Testing: Postman

## Project Structure

```text
ecommerce-testing-app/
├── backend/
├── database/
│   ├── ecommerce_schema.sql
│   └── ecommerce_seed_data.sql
├── frontend/
├── postman/
│   ├── Ecommerce_API_Collection.json
│   └── Ecommerce_Local_Environment.json
├── .gitignore
├── README.md
└── package.json
```

## Prerequisites

Install the following before running the application:

1. Node.js and npm
2. MySQL Server 8.0
3. MySQL Workbench
4. Git
5. Postman

## Step 1: Clone the Repository

```bash
git clone https://github.com/bharatkale94/ecommerce-testing-app.git
cd ecommerce-testing-app
```

## Step 2: Set Up the Database

1. Open MySQL Workbench.
2. Connect to your local MySQL server.
3. Open and execute `database/ecommerce_schema.sql`.
4. Open and execute `database/ecommerce_seed_data.sql`.
5. Refresh the schemas and verify that `ecommerce_testing` has been created.

**Note:** The schema script drops and recreates the application tables. Run it only on a fresh or disposable practice database.

## Step 3: Configure Environment Variables

1. Navigate to the `backend` folder.
2. Create a copy of `.env.example`.
3. Rename the copied file to `.env`.
4. Update the values with your local MySQL credentials and your own secret values.

Do not upload your `.env` file to GitHub.

## Step 4: Install Dependencies

From the project root, run:

```bash
npm install
npm run install:backend
```

## Step 5: Start the Application

From the project root, run:

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## Step 6: Test APIs Using Postman

1. Open Postman.
2. Import `postman/Ecommerce_API_Collection.json`.
3. Import `postman/Ecommerce_Local_Environment.json`.
4. Select the imported local environment.
5. Execute the API requests.

Update the environment variables if your local configuration differs.

## Demo Login Details

For seeded demo customer accounts:

- Password: `Student@123`
- Example email: `customer07@example.test`

Use these demo credentials only with the provided practice database.

## Important Notes

- This project is intended for local learning and testing.
- Each student should use their own local MySQL database.
- Do not commit passwords, secret keys, or personal data.
- Do not use this application with real customer information.
