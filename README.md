# React Food Ordering App

A full-stack web application for ordering food, built with a React frontend and a Node.js/Express backend. Users can browse a menu, add items to a cart, and place an order.

## Features

- View a list of available meals with images, descriptions, and prices.
- Add items to a shopping cart.
- View and manage items in the cart.
- Fill out a form with customer details to place an order.
- Basic form validation on the backend.

## Tech Stack

- **Frontend**: React
- **Backend**: Node.js, Express.js

## Project Structure

```
react-food-ordering/
├── backend/
│   ├── data/
│   │   ├── available-meals.json
│   │   └── orders.json
│   ├── public/
│   │   └── images/
│   └── app.js
├── frontend/
│   ├── public/
│   └── src/
└── README.md
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or [yarn](https://yarnpkg.com/)) installed on your system.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <your-repository-url>
    cd react-food-ordering
    ```

2.  **Install backend dependencies:**

    ```bash
    cd backend
    npm install
    ```

3.  **Install frontend dependencies:**

    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

1.  **Start the backend server:**
    In the `backend` directory, run the following command:

    ```bash
    node app.js
    ```

    The server will start on `http://localhost:3000`.

2.  **Start the frontend application:**
    In a separate terminal, navigate to the `frontend` directory and run:
    ```bash
    npm start
    ```
    This will open the application in your default web browser at `http://localhost:3001` (or another available port).

## API Endpoints

The backend server exposes the following RESTful endpoints:

- `GET /meals`: Retrieves a list of all available meals from `backend/data/available-meals.json`.
- `POST /orders`: Submits a new order. The request body should be a JSON object containing the order details. The new order is saved to `backend/data/orders.json`.
