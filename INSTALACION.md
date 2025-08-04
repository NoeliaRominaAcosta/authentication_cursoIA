# Instalación de bcrypt

## Paso 1: Instalar dependencias
```bash
npm install
```

## Paso 2: Verificar que bcrypt esté instalado
```bash
npm list bcrypt
```

## Paso 3: Iniciar el servidor
```bash
npm start
```

## Nota importante
Si tienes problemas con bcrypt en Windows, puedes usar:
```bash
npm install bcryptjs
```

Y cambiar en server.js:
```javascript
const bcrypt = require('bcryptjs');
``` 

## ✅ **Cambios implementados:**

###  **Dependencias:**
- ✅ Agregado `bcrypt: ^5.1.1` al `package.json`

### 🔧 **Servidor actualizado:**

```javascript
const bcrypt = require('bcrypt');

// Ruta POST /api/register
app.post('/api/register', async (req, res) => {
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
        
        // Imprimir en consola los datos recibidos y el hash
        console.log('=== DATOS DE REGISTRO RECIBIDOS ===');
        console.log('Email:', email);
        console.log('Password (original):', password);
        console.log('ConfirmPassword:', confirmPassword);
        console.log('Password (hash):', hashedPassword);
        console.log('Salt rounds:', saltRounds);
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
```

## 🔧 **Características implementadas:**

- ✅ **bcrypt.hash()** con salt de 10 rounds
- ✅ **Función async/await** para manejar la encriptación
- ✅ **Validación de contraseñas** en el servidor
- ✅ **Hash mostrado en consola** del servidor
- ✅ **Manejo de errores** apropiado

## 📡 **Ejemplo de salida en consola del servidor:**

```
=== DATOS DE REGISTRO RECIBIDOS ===
Email: usuario@ejemplo.com
Password (original): contraseña123
ConfirmPassword: contraseña123
Password (hash): $2b$10$rQZ8K9mN2pL5vX7wY3tU6sA1bC4dE5fG6hI7jK8lM9nO0pQ1rS2tU3vW4xY5z
Salt rounds: 10
Timestamp: 2024-01-01T12:00:00.000Z
====================================
```

## ️ **Para usar:**

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   ```bash
   npm start
   ```

3. **Probar el formulario de registro** y ver el hash en la consola del servidor

El hash generado por bcrypt es seguro y único cada vez, incluso para la misma contraseña, gracias al salt automático que incluye. 