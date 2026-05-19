console.log('Trabajando con Express');

import express, { response } from 'express';
import { request } from 'node:http';

const app = express();

const products = [
    {id: 1, name: "Producto 1", Precio: 300 },
    {id: 2, name: "Producto 2", Precio: 400 },
    {id: 3, name: "Producto 3", Precio: 500 },
];

app.get("/products", (req, res) => {
    res.send(products);
});

// Implementamos un Middleware
// Tiene que estar en la posición adonde se va a utilizar
app.use((req, res,next) => {
    console.log(req.method, req.url);
});

app.get("/", (req, res) => {
    res.send("Hola mundo !!");
});

app.get("/products", (req, res) => {
    res.send("Listado de productos");
});

app.get("/products/:id", (req, res) => {
    res.send(`Producto ${req.params.id}` );
});

// Implementamos un Middleware, el cual nos puede dirigir hacia cualquier punto en la App.
// Controlan el tráfico, un login etc.
app.use((req, res, next) => {
    res.send("Not found");
});

app.listen(3000, () => console.log("http://localhost:3000"));