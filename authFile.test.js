const fs = require('fs');
const path = require('path');
const { registrar, login, saveUsers } = require('./authFile');
const filePath = path.join(__dirname, 'usuarios_test.json');


// Limpiar archivo JSON antes de cada prueba
beforeEach(() => {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
});

test('Registrar un usuario correctamente', () => {
    const result = registrar('usuario1', '1234');
    expect(result.success).toBe(true);
    expect(result.message).toBe("Usuario registrado con éxito.");
});

test('No permitir registrar un usuario repetido', () => {
    registrar('usuario1', '1234');
    const result = registrar('usuario1', '1234');
    expect(result.success).toBe(false);
    expect(result.message).toBe("El usuario ya existe.");
});

test('Login exitoso', () => {
    registrar('usuario1', '1234');
    const result = login('usuario1', '1234');
    expect(result.success).toBe(true);
    expect(result.message).toBe("¡Inicio de sesión exitoso!");
});

test('Login fallido con contraseña incorrecta', () => {
    registrar('usuario1', '1234');
    const result = login('usuario1', 'wrong');
    expect(result.success).toBe(false);
    expect(result.message).toBe("Usuario o contraseña incorrectos.");
});

test('Login fallido con usuario inexistente', () => {
    const result = login('noexiste', '1234');
    expect(result.success).toBe(false);
    expect(result.message).toBe("Usuario o contraseña incorrectos.");
});
