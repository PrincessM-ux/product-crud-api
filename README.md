# 📱 Product CRUD API

Hi, welcome! 👋

This is a small API I built with **Express.js** for my class assignment. It lets you add products, view them, update them and delete them. I used the **Google Pixel 11 Pro** as my example product.

## What it can do

- Create a product
- Get all products
- Get one product by its ID
- Update a product
- Delete a product

There's no database here. Products are kept **in memory**, so anything you add or change is gone when you restart the server.

## What you need

- [Node.js](https://nodejs.org) installed
- [Postman](https://www.postman.com/downloads/) (desktop app) to test it

## How to run it

```bash
git clone https://github.com/PrincessM-ux/product-crud-api.git
cd product-crud-api
npm install
node app.js
```

When you see `Server is running on port 3000`, you're good to go.

## Endpoints

| Method | URL | What it does |
|---|---|---|
| POST | `/api/products` | Creates a product |
| GET | `/api/products` | Shows all products |
| GET | `/api/products/:id` | Shows one product |
| PUT | `/api/products/:id` | Updates a product |
| DELETE | `/api/products/:id` | Deletes a product |

Replace `:id` with the product's number, for example `/api/products/1`.

## Try it out

Send a **POST** request to `http://localhost:3000/api/products`. In Postman, choose **Body → raw → JSON** and paste this:

```json
{
  "name": "Google Pixel 11 Pro",
  "brand": "Google",
  "price": 1800000,
  "description": "Google Pixel 11 Pro smartphone with a triple rear camera",
  "color": "Obsidian",
  "storage": "256GB",
  "ram": "12GB",
  "screenSize": "6.3 inches",
  "refreshRate": "1-120Hz",
  "processor": "Google Tensor G6",
  "rearCamera": "50MP + 48MP + 48MP",
  "frontCamera": "42MP",
  "battery": "4850mAh",
  "operatingSystem": "Android 17",
  "quantity": 10
}
```

All 15 fields are needed when creating a product. The price is just a sample figure.

To update a product, send only what you want to change:

```json
{
  "quantity": 5
}
```

## Responses you might see

| Code | Meaning |
|---|---|
| 200 | It worked |
| 201 | Product created |
| 400 | Some fields are missing |
| 404 | Product not found |


Made by [PrincessM-ux](https://github.com/PrincessM-ux). Thanks for stopping by!
