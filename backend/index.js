const app = require('./server');
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📝 Formulario de login: http://localhost:${PORT}`);
    console.log(`📝 Formulario de registro: http://localhost:${PORT}/register`);
    console.log(`🔗 API de registro: POST http://localhost:${PORT}/api/register`);
    console.log(`🔗 API de login: POST http://localhost:${PORT}/api/login`);
    console.log(`🏥 Health check: GET http://localhost:${PORT}/api/health`);
}); 