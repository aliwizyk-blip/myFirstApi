//import express from 'express';

const express = require ('express');
const app = express();

// define your middleware here
app.use(express.json());

//define port
const PORT = 3000;

// define your data storage
const products =[];

//1. create a product

app.post('/api/products', (req, res) => {
    
    if (Array.isArray(req.body)) {
    
    const newProducts = req.body.map(item => ({
        productId: item.product_id,
        name: item.name,
        price: item.price,
        category: item.category,
        currency: item.currency,
        inStock: item.in_stock,
        quantity: item.quantity
    }));

    products.push(...newProducts);
       return res.status(201).json(newProducts);

    } else {
const {product_id, name, price, category, size, color, quantity} = req.body;
    if(!name || !price) {
        return res.status(400).json({ error: 'Name and price are  required'});
    }

    const newProduct = {productId: product_id, 
        name,
         price, 
         category, 
         price, 
         currency,
         inStock: in_stock,
         quantity
        };

products.push(newProduct);
return res.status(201).json(newProduct);
    
}
});




//2. get all product
app.get('/api/products',(_req, res) => {
    res.json(products);
});

//3. Get all products by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => String(p.productId) === req.params.id);

    if(!product) {
        return res.status(404).json({error: 'Product not available'})
    }
    res.status(200).json(product);
});
// 4. Update Product(put)
app.put('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => String(p.productId) === req.params.id);

    if (index === -1) {
       return res.status(400).json({error: 'Product not available'});
    }
 products[index] = {
        ...products[index],
        ...req.body,
        productId: products[index].productId
 };
 res.status(200).json(products[index]); 
});

// 5. Delete Product(Delete)

app.delete('/api/products/:id', (req, res) => {
    const index = products.findIndex(p => String(p.productId) === req.params.id);

    if (index === -1) {
        return res.status(404).json({error: 'product not available'});
    }
const deletedProduct = products.splice(index, 1);
   return res.status(200).json({ message: 'product deleted', product: deletedProduct[0]});

});

//Define your route here
app.get("/", (req, res) => {
res.send("<h1>Hello</h1>");
});

app.listen(PORT, () => {
console.log(`Server is runnner on port ${PORT}`);
});