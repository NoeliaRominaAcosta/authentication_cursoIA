# Pruebas con Jest para la API de Login

Este documento describe las pruebas implementadas para el endpoint POST `/api/login` usando Jest y Supertest.

## 🧪 Configuración de Pruebas

### Dependencias instaladas:
- **Jest**: Framework de pruebas
- **Supertest**: Para probar endpoints HTTP
- **bcrypt**: Para verificar encriptación de contraseñas

### Scripts disponibles:
```bash
npm test              # Ejecutar todas las pruebas
npm run test:watch    # Ejecutar pruebas en modo watch
npm run test:coverage # Ejecutar pruebas con reporte de cobertura
```

## 📋 Casos de Prueba Cubiertos

### 🔐 Pruebas de bcrypt (bcrypt.test.js)
- **Encriptación**: Verifica que las contraseñas se encripten correctamente
- **Validación**: Confirma que bcrypt.compare funcione correctamente
- **Salt aleatorio**: Verifica que hashes sean únicos para la misma contraseña
- **Formato de hash**: Valida el formato correcto de bcrypt
- **Flujo completo**: Simula registro y login con encriptación
- **Casos edge**: Prueba contraseñas especiales, Unicode, emojis
- **Diferentes salt rounds**: Verifica funcionamiento con diferentes valores

### 🔍 Pruebas unitarias de validación (passwordValidator.test.js)
- **Campos vacíos**: Verifica validación de campos requeridos
- **Coincidencia**: Confirma que las contraseñas coincidan exactamente
- **Case sensitive**: Valida que sea sensible a mayúsculas/minúsculas
- **Espacios**: Prueba manejo de espacios extra
- **Caracteres especiales**: Valida contraseñas con símbolos especiales
- **Casos edge**: Prueba contraseñas muy largas, Unicode, emojis

### ✅ Login Exitoso (login.test.js)
- **Credenciales válidas**: Verifica que un usuario registrado pueda hacer login
- **Contraseña encriptada**: Confirma que las contraseñas se almacenan encriptadas con bcrypt
- **Respuesta correcta**: Valida la estructura de la respuesta exitosa

### ❌ Contraseña Incorrecta (login.test.js)
- **Contraseña errónea**: Verifica que falle con contraseña incorrecta
- **Contraseña vacía**: Valida el manejo de contraseñas vacías
- **Código de estado 401**: Confirma el código de error apropiado

### ❌ Usuario Inexistente (login.test.js)
- **Email no registrado**: Verifica que falle con usuario inexistente
- **Email vacío**: Valida el manejo de emails vacíos
- **Mensaje de error genérico**: Confirma que no revele información sensible

### 🔍 Validaciones de Entrada (login.test.js)
- **Campos faltantes**: Prueba validación de campos requeridos
- **Body vacío**: Verifica manejo de requests sin datos
- **Tipos de datos**: Valida el procesamiento correcto de tipos

### 🎯 Casos Edge (login.test.js)
- **Caracteres especiales en email**: Prueba emails con símbolos especiales
- **Contraseñas complejas**: Valida contraseñas con caracteres especiales

## 🏗️ Estructura de Pruebas

### Organización:
```
__tests__/
├── login.test.js              # Pruebas del endpoint /api/login
├── bcrypt.test.js             # Pruebas específicas de bcrypt
└── passwordValidator.test.js  # Pruebas unitarias de validación de contraseñas
utils/
└── passwordValidator.js       # Función utilitaria de validación
```

### Configuración:
- **jest.config.js**: Configuración de Jest
- **jest.setup.js**: Setup global para las pruebas
- **app.js**: Aplicación Express separada para pruebas

### Funciones de utilidad:
- `app.clearUsers()`: Limpia la base de datos simulada
- `app.getUsers()`: Obtiene usuarios registrados

## 🚀 Ejecutar Pruebas

### Instalar dependencias:
```bash
npm install
```

### Ejecutar todas las pruebas:
```bash
npm test
```

### Ejecutar con coverage:
```bash
npm run test:coverage
```

### Ejecutar en modo watch:
```bash
npm run test:watch
```

## 📊 Ejemplo de Salida

```
 PASS  __tests__/bcrypt.test.js
  bcrypt - Encriptación y Validación de Contraseñas
    Encriptación de contraseñas
      ✓ debería encriptar una contraseña con salt de 10 rounds (23 ms)
      ✓ debería generar hashes diferentes para la misma contraseña (45 ms)
      ✓ debería encriptar contraseñas con caracteres especiales (12 ms)
      ✓ debería encriptar contraseñas vacías (8 ms)
    Validación de contraseñas con bcrypt.compare
      ✓ debería validar correctamente una contraseña encriptada (15 ms)
      ✓ debería rechazar una contraseña incorrecta (12 ms)
      ✓ debería validar contraseñas con caracteres especiales (12 ms)
      ✓ debería validar contraseñas vacías (8 ms)
      ✓ debería rechazar contraseña vacía contra hash de contraseña no vacía (8 ms)
    Flujo completo de registro y login
      ✓ debería simular el flujo completo de registro y login (23 ms)
      ✓ debería fallar el login con contraseña incorrecta en el flujo completo (12 ms)
    Diferentes salt rounds
      ✓ debería funcionar con diferentes valores de salt rounds (67 ms)
      ✓ debería generar hashes más lentos con más salt rounds (89 ms)
    Casos edge y seguridad
      ✓ debería manejar contraseñas muy largas (34 ms)
      ✓ debería manejar contraseñas con emojis (12 ms)
      ✓ debería manejar contraseñas con caracteres Unicode (12 ms)
      ✓ debería rechazar hash inválido (3 ms)

 PASS  __tests__/passwordValidator.test.js
  validatePasswordMatch
    Validación de campos vacíos
      ✓ debería fallar cuando la primera contraseña está vacía (2 ms)
      ✓ debería fallar cuando la segunda contraseña está vacía (1 ms)
      ✓ debería fallar cuando ambas contraseñas están vacías (1 ms)
      ✓ debería fallar cuando la primera contraseña es null (1 ms)
      ✓ debería fallar cuando la segunda contraseña es undefined (1 ms)
    Validación de coincidencia de contraseñas
      ✓ debería fallar cuando las contraseñas no coinciden (1 ms)
      ✓ debería fallar cuando las contraseñas son diferentes (case sensitive) (1 ms)
      ✓ debería fallar cuando una contraseña tiene espacios extra (1 ms)
    Casos exitosos
      ✓ debería ser válido cuando las contraseñas coinciden exactamente (1 ms)
      ✓ debería ser válido con contraseñas que contienen caracteres especiales (1 ms)
      ✓ debería ser válido con contraseñas que contienen espacios (1 ms)
      ✓ debería ser válido con contraseñas que contienen emojis (1 ms)
      ✓ debería ser válido con contraseñas que contienen caracteres Unicode (1 ms)
    Casos edge
      ✓ debería ser válido con contraseñas de un solo carácter (1 ms)
      ✓ debería ser válido con contraseñas muy largas (3 ms)
      ✓ debería fallar cuando solo una contraseña tiene espacios (1 ms)

 PASS  __tests__/login.test.js
  POST /api/login
    Login exitoso
      ✓ debería hacer login exitoso con credenciales válidas (45 ms)
      ✓ debería hacer login exitoso con contraseña encriptada correctamente (23 ms)
    Contraseña incorrecta
      ✓ debería fallar con contraseña incorrecta (12 ms)
      ✓ debería fallar con contraseña vacía (3 ms)
    Usuario inexistente
      ✓ debería fallar con usuario que no existe (3 ms)
      ✓ debería fallar con email vacío (2 ms)
    Validaciones de entrada
      ✓ debería fallar sin email (2 ms)
      ✓ debería fallar sin password (2 ms)
      ✓ debería fallar con body vacío (2 ms)
    Casos edge
      ✓ debería manejar caracteres especiales en email (23 ms)
      ✓ debería manejar contraseñas con caracteres especiales (23 ms)

Test Suites: 3 passed, 3 total
Tests:       45 passed, 45 total
Snapshots:   0 total
Time:        3.789 s

## 🔧 Configuración Avanzada

### Variables de entorno para pruebas:
```bash
NODE_ENV=test npm test
```

### Debugging de pruebas:
```bash
npm test -- --verbose
```

### Ejecutar pruebas específicas:
```bash
npm test -- --testNamePattern="Login exitoso"
```

## 📝 Notas Importantes

- **Base de datos simulada**: Las pruebas usan un array en memoria
- **Limpieza automática**: Cada prueba limpia los datos previos
- **Encriptación verificada**: Se valida que las contraseñas estén encriptadas
- **Seguridad**: Los mensajes de error no revelan información sensible
- **Cobertura**: Las pruebas cubren todos los flujos principales del endpoint

## 🚀 Próximos Pasos

- [ ] Agregar pruebas de integración con base de datos real
- [ ] Implementar pruebas de rendimiento
- [ ] Agregar pruebas de rate limiting
- [ ] Crear pruebas para otros endpoints (register, health)
- [ ] Implementar mocks para servicios externos 