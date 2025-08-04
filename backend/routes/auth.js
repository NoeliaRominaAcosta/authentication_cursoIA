const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();

// Simular base de datos de usuarios
const users = [];

// Ruta POST /api/register
router.post('/register', async (req, res) => {
    try {
        const { email, password, confirmPassword } = req.body;
        
        // Validar que los campos existan
        if (!email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Email, password y confirmPassword son requeridos'
            });
        }
        
        // Validar que las contraseñas coincidan
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Las contraseñas no coinciden'
            });
        }
        
        // Encriptar la contraseña usando bcrypt
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        // Verificar si el usuario ya existe
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'El email ya está registrado'
            });
        }
        
        // Guardar usuario en la "base de datos"
        const newUser = {
            email: email,
            password: hashedPassword,
            registeredAt: new Date().toISOString()
        };
        users.push(newUser);
        
        // Imprimir en consola los datos recibidos y el hash
        console.log('=== DATOS DE REGISTRO RECIBIDOS ===');
        console.log('Email:', email);
        console.log('Password (original):', password);
        console.log('ConfirmPassword:', confirmPassword);
        console.log('Password (hash):', hashedPassword);
        console.log('Salt rounds:', saltRounds);
        console.log('Usuarios registrados:', users.length);
        console.log('Timestamp:', new Date().toISOString());
        console.log('====================================');
        
        // Responder con éxito
        res.status(200).json({
            success: true,
            message: 'Registro exitoso',
            data: {
                email: email,
                registeredAt: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('Error en /api/register:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Ruta POST /api/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validar campos
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y password son requeridos'
            });
        }
        
        // Buscar usuario
        const user = users.find(u => u.email === email);
        
        if (!user) {
            console.log('=== INTENTO DE LOGIN FALLIDO ===');
            console.log('Email:', email);
            console.log('Motivo: Usuario no encontrado');
            console.log('Timestamp:', new Date().toISOString());
            console.log('==================================');
            
            return res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            });
        }
        
        // Comparar contraseña con bcrypt.compare
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        console.log('=== DATOS DE LOGIN RECIBIDOS ===');
        console.log('Email:', email);
        console.log('Password (recibida):', password);
        console.log('Password (hash guardado):', user.password);
        console.log('¿Contraseña válida?:', isPasswordValid);
        console.log('Timestamp:', new Date().toISOString());
        console.log('==================================');
        
        if (isPasswordValid) {
            // Login exitoso
            res.status(200).json({
                success: true,
                message: 'Login exitoso',
                data: {
                    email: email,
                    loggedInAt: new Date().toISOString()
                }
            });
        } else {
            // Contraseña incorrecta
            res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            });
        }
        
    } catch (error) {
        console.error('Error en /api/login:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Ruta para ver usuarios registrados (solo para desarrollo)
router.get('/users', (req, res) => {
    res.json({
        success: true,
        count: users.length,
        users: users.map(user => ({
            email: user.email,
            registeredAt: user.registeredAt
            // No mostramos las contraseñas por seguridad
        }))
    });
});

// Función para limpiar usuarios (útil para pruebas)
router.clearUsers = () => {
    users.length = 0;
};

// Función para obtener usuarios (útil para pruebas)
router.getUsers = () => {
    return [...users];
};

module.exports = router; 