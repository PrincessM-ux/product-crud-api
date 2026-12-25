const express = require('express');
const app = express();

// define middleware
app.use(express.json());

// in-memory storage
const products = [];
let nextId = 1;

// the 15 qualities of a product
const fields = [
    'name', 'brand', 'price', 'description', 'color',
    'storage', 'ram', 'screenSize', 'refreshRate', 'processor',
    'rearCamera', 'frontCamera', 'battery', 'operatingSystem', 'quantity'
];

app.get('/', (req, res) => {
    res.send('Welcome to my Product API!');
});

// CREATE a product
app.post('/api/products', (req, res) => {
    const body = req.body || {};
    const missing = fields.filter(field => body[field] === undefined || body[field] === '');

    if (missing.length > 0) {
        return res.status(400).json({ error: 'These fields are required', missing });
    }

    const product = { id: nextId++ };
    fields.forEach(field => product[field] = body[field]);

    products.push(product);
    res.status(201).json(product);
});

// READ all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// READ one product by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
});

// UPDATE a product
app.put('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const body = req.body || {};
    fields.forEach(field => {
        if (body[field] !== undefined && body[field] !== '') {
            product[field] = body[field];
        }
    });

    res.json(product);
});

// DELETE a product
app.delete('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    const [deleted] = products.splice(index, 1);
    res.json({ message: 'Product deleted', product: deleted });
});

// define port and start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
