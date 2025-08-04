# Formularios de Login y Registro con API Express

Este proyecto incluye formularios responsivos de login y registro con una API backend en Express.js.

## 🚀 Características

- **Formularios responsivos** con validaciones en JavaScript
- **API REST** con Express.js
- **Validaciones del lado cliente y servidor**
- **Diseño moderno** con CSS y animaciones
- **Navegación entre formularios**

## 📁 Estructura del Proyecto

```
├── backend/                # Backend Node.js/Express
│   ├── routes/             # Rutas de la API
│   │   ├── auth.js         # Rutas de autenticación
│   │   └── health.js       # Rutas de health check
│   ├── utils/              # Utilidades
│   │   └── passwordValidator.js # Validador de contraseñas
│   ├── tests/              # Pruebas del backend
│   │   ├── login.test.js   # Pruebas del endpoint login
│   │   ├── bcrypt.test.js  # Pruebas de bcrypt
│   │   └── passwordValidator.test.js # Pruebas de validación
│   ├── server.js           # Configuración del servidor
│   └── index.js            # Punto de entrada del servidor
├── frontend/               # Frontend HTML/CSS/JS
│   ├── pages/              # Páginas HTML
│   │   ├── login.html      # Formulario de login
│   │   └── register.html   # Formulario de registro
│   ├── css/                # Estilos
│   │   ├── styles.css      # Estilos del login
│   │   └── register-styles.css # Estilos del registro
│   └── js/                 # Lógica JavaScript
│       ├── login.js        # Lógica del login
│       └── register.js     # Lógica del registro
├── package.json            # Dependencias y scripts
├── jest.config.js          # Configuración de Jest
├── jest.setup.js           # Setup de Jest
└── .gitignore              # Archivos a ignorar
```

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   ```bash
   npm start
   ```

3. **Para desarrollo (con nodemon):**
   ```bash
   npm run dev
   ```

## 🌐 URLs del Proyecto

- **Formulario de Login:** http://localhost:3000
- **Formulario de Registro:** http://localhost:3000/register
- **API de Login:** POST http://localhost:3000/api/login
- **API de Registro:** POST http://localhost:3000/api/register
- **Health Check:** GET http://localhost:3000/api/health

## 📡 Endpoints de la API

### POST /api/register
Registra un nuevo usuario.

**Body:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Registro exitoso",
  "data": {
    "email": "usuario@ejemplo.com",
    "registeredAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### POST /api/login
Autentica un usuario existente.

**Body:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "email": "usuario@ejemplo.com",
    "loggedInAt": "2024-01-01T12:00:00.000Z"
  }
}
```

## ✅ Validaciones

### Cliente (JavaScript)
- **Email:** Formato válido
- **Contraseña:** Mínimo 6 caracteres
- **Confirmar contraseña:** Debe coincidir
- **Campos obligatorios:** No pueden estar vacíos

### Servidor (Express)
- **Campos requeridos:** Email y password
- **Validación de datos:** Verificación de tipos
- **Manejo de errores:** Respuestas apropiadas

## 🎨 Características del Diseño

- **Responsive:** Adaptable a móviles, tablets y desktop
- **Moderno:** Gradientes, efectos glassmorphism
- **Animaciones:** Transiciones suaves y efectos hover
- **Estados visuales:** Indicadores de error y éxito
- **Accesibilidad:** Labels apropiados y navegación por teclado

## 🔧 Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **Middleware:** body-parser, cors
- **Seguridad:** bcrypt (hash de contraseñas)
- **Testing:** Jest, Supertest
- **Desarrollo:** nodemon (para desarrollo)

## Desarrollo con nodemon
npm run dev

# Ejecutar pruebas
npm test

# Pruebas con coverage
npm run test:coverage 


## 📝 Notas de Desarrollo

- Los datos se imprimen en la consola del servidor
- No se almacenan permanentemente (solo en memoria)
- Las contraseñas no se devuelven en las respuestas por seguridad
- CORS habilitado para desarrollo local


## 🚀 Próximos Pasos

- [x] ✅ Implementar hash de contraseñas (bcrypt)
- [x] ✅ Agregar pruebas unitarias con Jest
- [x] ✅ Reorganizar estructura modular
- [ ] Integrar base de datos (MongoDB/PostgreSQL)
- [ ] Agregar autenticación JWT
- [ ] Implementar validación de email único
- [ ] Agregar recuperación de contraseña
- [ ] Implementar rate limiting
- [ ] Agregar logs estructurados 