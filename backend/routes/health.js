const express = require('express');
const router = express.Router();

// Ruta de prueba para verificar que el servidor funciona
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

module.exports = router; 