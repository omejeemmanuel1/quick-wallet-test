## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## In-Memory Storage

This wallet service utilizes in-memory storage for all its data. This means that all wallet information, including balances and transaction histories, is stored directly in the application's memory while it is running.

**Key characteristics of in-memory storage in this context:**

* **Volatile:** Data is not persisted. If the application restarts or crashes, all wallet data will be lost.
* **Fast:** Accessing and manipulating data in memory is significantly faster than disk-based storage solutions.
* **Simple:** It simplifies the project setup by removing the need for a database or external data store, making it ideal for demonstration or rapid prototyping purposes.

For a production environment, a persistent storage solution (e.g., a database like PostgreSQL, MongoDB, or a distributed key-value store) would be required to ensure data durability and reliability.

## Testing with Postman

You can interact with the wallet service API using Postman (or any other API client). Ensure the application is running (e.g., via `npm run start:dev`) before sending requests. The API will be available at `http://localhost:3000/wallet`.

### 1. Create a Wallet (POST)

* **Endpoint:** `http://localhost:3000/wallet`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Body (raw, JSON):**

    ```json
    {
        "id": "wallet123",
        "currency": "USD",
        "balance": 0
    }
    ```

* **Response (201 Created):**

    ```json
    {
        "id": "wallet123",
        "currency": "USD",
        "balance": 0,
        "transactions": []
    }
    ```

### 2. Fund a Wallet (POST)

* **Endpoint:** `http://localhost:3000/wallet/fund`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Body (raw, JSON):**

    ```json
    {
        "id": "wallet123",
        "amount": 100
    }
    ```

* **Response (200 OK):**

    ```json
    {
        "id": "wallet123",
        "currency": "USD",
        "balance": 100,
        "transactions": [
            {
                "type": "credit",
                "amount": 100,
                "timestamp": "2023-10-27T10:00:00.000Z"
            }
        ]
    }
    ```

### 3. Transfer Funds (POST)

* **Endpoint:** `http://localhost:3000/wallet/transfer`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Body (raw, JSON):**

    ```json
    {
        "senderId": "wallet123",
        "receiverId": "wallet456",
        "amount": 50
    }
    ```

    *(Note: You'll need to create `wallet456` first using the "Create a Wallet" endpoint.)*
* **Response (200 OK):**

    ```json
    {
        "senderWallet": {
            "id": "wallet123",
            "currency": "USD",
            "balance": 50,
            "transactions": [
                {
                    "type": "credit",
                    "amount": 100,
                    "timestamp": "2023-10-27T10:00:00.000Z"
                },
                {
                    "type": "debit",
                    "amount": 50,
                    "timestamp": "2023-10-27T10:05:00.000Z",
                    "relatedWalletId": "wallet456"
                }
            ]
        },
        "receiverWallet": {
            "id": "wallet456",
            "currency": "USD",
            "balance": 50,
            "transactions": [
                {
                    "type": "credit",
                    "amount": 50,
                    "timestamp": "2023-10-27T10:05:00.000Z",
                    "relatedWalletId": "wallet123"
                }
            ]
        }
    }
    ```

### 4. Get Wallet Details (GET)

* **Endpoint:** `http://localhost:3000/wallet/:id` (replace `:id` with the actual wallet ID, e.g., `wallet123`)
* **Method:** `GET`
* **Response (200 OK):**

    ```json
    {
        "id": "wallet123",
        "currency": "USD",
        "balance": 50,
        "transactions": [
            {
                "type": "credit",
                "amount": 100,
                "timestamp": "2023-10-27T10:00:00.000Z"
            },
            {
                "type": "debit",
                "amount": 50,
                "timestamp": "2023-10-27T10:05:00.000Z",
                "relatedWalletId": "wallet456"
            }
        ]
    }
    ```

## Project setup

```bash
npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test
