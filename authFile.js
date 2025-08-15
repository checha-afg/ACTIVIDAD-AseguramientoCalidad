const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'usuarios.json');

function getUsers() {
    if (!fs.existsSync(filePath)) return {};
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '{}');
}

function saveUsers(users) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
}

function registrar(username, password) {
    if (!username || !password) return { success: false, message: "Todos los campos son obligatorios." };
    const users = getUsers();
    if (users[username]) return { success: false, message: "El usuario ya existe." };

    users[username] = password;
    saveUsers(users);
    return { success: true, message: "Usuario registrado con éxito." };
}

function login(username, password) {
    const users = getUsers();
    if (users[username] && users[username] === password) {
        return { success: true, message: "¡Inicio de sesión exitoso!" };
    } else {
        return { success: false, message: "Usuario o contraseña incorrectos." };
    }
}

module.exports = { registrar, login, getUsers, saveUsers, filePath };
