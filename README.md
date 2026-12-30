# Project Management API

A REST API built with Node.js and Express for managing data used by a project management application.

The API uses MongoDB for data storage and Mongoose for object modeling.

## Features

- Resource-based API routing.
- Retrieve collections of resources.
- Retrieve individual resources by ID.
- Create and delete resources.
- MongoDB integration using Mongoose.

## Technologies

- Node.js
- Express
- MongoDB
- Mongoose

## Getting Started

### Prerequisites

- Node.js
- npm
- A MongoDB database

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure the MongoDB connection string in `app.js` to point to your database. Do not commit database credentials to the repository.

4. Start the application:

   ```bash
   npm start
   ```

The API is mounted under `/api`.

## API

The API uses resource-based routes:

- `GET /api/:resource` – Retrieve a collection.
- `GET /api/:resource/:id` – Retrieve a resource by ID.
- `POST /api/:resource` – Create a resource.
- `DELETE /api/:resource/:id` – Delete a resource.

Available resources depend on the controllers registered in the application.
