const express = require('express');
const path = require('path');
const { registrar, login } = require('./authFile');

const app = express();
app.use(express.json());
app.use(express.static('public')); // Servir archivos web

// Endpoint de registro
app.post('/api/registrar', (req, res) => {
    const { username, password } = req.body;
    const result = registrar(username, password);
    res.json(result);
});

// Endpoint de login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const result = login(username, password);
    res.json(result);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
