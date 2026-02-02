# WP Backend Challenge

This repository contains the backend solution for the WP FullStack Developer Test. It's a Nest.js application built with TypeScript, following the principles of Hexagonal Architecture (Ports and Adapters).

## How to run it

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root of the project with the following variables:
    ```
    DB_HOST=localhost
    DB_PORT=5432
    DB_USERNAME=your_db_user
    DB_PASSWORD=your_db_password
    DB_NAME=wp_db
    WP_API_URL=https://api-sandbox.co.uat.wp.dev/v1
    WP_PUBLIC_KEY=your_wp_public_key
    WP_PRIVATE_KEY=your_wp_private_key
    WP_INTEGRITY_KEY=your_wp_integrity_key
    ```
4.  Run the application in development mode:
    ```bash
    npm run start:dev
    ```

## Implementations

*   **Nest.js Application**: A scalable and maintainable backend built with Nest.js.
*   **Hexagonal Architecture**: The code is structured following the Ports and Adapters pattern, separating business logic from infrastructure concerns.
*   **Database**: Uses PostgreSQL with TypeORM for data persistence. The database is seeded with initial product data.
*   **API Endpoints**:
    *   `GET /products`: Fetches all available products.
    *   `POST /transactions`: Creates a new transaction and processes the payment through WP.
*   **WP Integration**: Connects to the WP sandbox environment to process payments.
*   **Testing**: The project is set up with Jest for unit and end-to-end tests.

## What's Missing

This is the backend-only implementation for the challenge. Based on the requirements in the "WP FullStack Test" document, the following items are still needed to complete the project:

*   **Frontend Application**: A frontend application (React or Vue.js) to interact with this backend is required.
*   **Deployment**: The application needs to be deployed to a cloud provider (e.g., AWS).
*   **API Documentation**: A Postman collection or a Swagger UI for the API should be generated and linked in this README.
*   **Test Coverage**: Run the tests and ensure the coverage is above 80% as required.
*   **Customer and Delivery Data**: The current database schema does not include tables for customers or deliveries, which are part of the requirements.
*   **Full Transaction Flow**: While the backend handles transaction creation, the full user flow (including frontend status pages and redirection) needs to be implemented.
*   **Security Headers**: Implement OWASP-aligned security headers.
