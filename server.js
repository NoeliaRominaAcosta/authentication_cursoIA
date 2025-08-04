const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Ruta principal - servir el formulario de login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ruta para el formulario de registro
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

// Ruta POST /api/register
app.post('/api/register', (req, res) => {
    try {
        const { email, password, confirmPassword } = req.body;
        
        // Validar que los campos existan
        if (!email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Email, password y confirmPassword son requeridos'
            });
        }
        
        // Imprimir en consola los datos recibidos
        console.log('=== DATOS DE REGISTRO RECIBIDOS ===');
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('ConfirmPassword:', confirmPassword);
        console.log('Timestamp:', new Date().toISOString());
        console.log('====================================');
        
        // Responder con éxito
        res.status(200).json({
            success: true,
            message: 'Registro exitoso',
            data: {
                email: email,
                // No devolvemos las contraseñas por seguridad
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

// Ruta POST /api/login (opcional, para completar la funcionalidad)
app.post('/api/login', (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validar que los campos existan
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y password son requeridos'
            });
        }
        
        // Imprimir en consola los datos recibidos
        console.log('=== DATOS DE LOGIN RECIBIDOS ===');
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Timestamp:', new Date().toISOString());
        console.log('==================================');
        
        // Responder con éxito
        res.status(200).json({
            success: true,
            message: 'Login exitoso',
            data: {
                email: email,
                loggedInAt: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('Error en /api/login:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

// Ruta de prueba para verificar que el servidor funciona
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📝 Formulario de login: http://localhost:${PORT}`);
    console.log(`📝 Formulario de registro: http://localhost:${PORT}/register`);
    console.log(`🔗 API de registro: POST http://localhost:${PORT}/api/register`);
    console.log(`🔗 API de login: POST http://localhost:${PORT}/api/login`);
    console.log(`🏥 Health check: GET http://localhost:${PORT}/api/health`);
}); 