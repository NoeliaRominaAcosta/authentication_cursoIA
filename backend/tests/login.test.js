const request = require('supertest');
const bcrypt = require('bcrypt');
const app = require('../server');

describe('POST /api/login', () => {
    beforeEach(() => {
        // Limpiar usuarios antes de cada prueba
        app.clearUsers();
    });

    describe('Login exitoso', () => {
        it('debería hacer login exitoso con credenciales válidas', async () => {
            // Primero registrar un usuario
            const testUser = {
                email: 'test@example.com',
                password: 'password123',
                confirmPassword: 'password123'
            };

            // Registrar usuario
            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Intentar hacer login
            const loginData = {
                email: 'test@example.com',
                password: 'password123'
            };

            const response = await request(app)
                .post('/api/login')
                .send(loginData)
                .expect(200);

            // Verificar respuesta
            expect(response.body).toHaveProperty('success', true);
            expect(response.body).toHaveProperty('message', 'Login exitoso');
            expect(response.body).toHaveProperty('data');
            expect(response.body.data).toHaveProperty('email', 'test@example.com');
            expect(response.body.data).toHaveProperty('loggedInAt');
        });

        it('debería hacer login exitoso con contraseña encriptada correctamente', async () => {
            // Registrar usuario
            const testUser = {
                email: 'test@example.com',
                password: 'password123',
                confirmPassword: 'password123'
            };

            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Verificar que la contraseña esté encriptada en la "base de datos"
            const users = app.getUsers();
            const user = users.find(u => u.email === 'test@example.com');
            
            expect(user).toBeDefined();
            expect(user.password).not.toBe('password123'); // No debería estar en texto plano
            expect(user.password).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/); // Formato bcrypt

            // Hacer login exitoso
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test@example.com',
                    password: 'password123'
                })
                .expect(200);

            expect(response.body.success).toBe(true);
        });
    });

    describe('Contraseña incorrecta', () => {
        it('debería fallar con contraseña incorrecta', async () => {
            // Registrar usuario
            const testUser = {
                email: 'test@example.com',
                password: 'password123',
                confirmPassword: 'password123'
            };

            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Intentar login con contraseña incorrecta
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test@example.com',
                    password: 'wrongpassword'
                })
                .expect(401);

            // Verificar respuesta de error
            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email o contraseña incorrectos');
        });

        it('debería fallar con contraseña vacía', async () => {
            // Registrar usuario
            const testUser = {
                email: 'test@example.com',
                password: 'password123',
                confirmPassword: 'password123'
            };

            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Intentar login con contraseña vacía
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test@example.com',
                    password: ''
                })
                .expect(400);

            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email y password son requeridos');
        });
    });

    describe('Usuario inexistente', () => {
        it('debería fallar con usuario que no existe', async () => {
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'nonexistent@example.com',
                    password: 'anypassword'
                })
                .expect(401);

            // Verificar respuesta de error
            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email o contraseña incorrectos');
        });

        it('debería fallar con email vacío', async () => {
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: '',
                    password: 'anypassword'
                })
                .expect(400);

            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email y password son requeridos');
        });
    });

    describe('Validaciones de entrada', () => {
        it('debería fallar sin email', async () => {
            const response = await request(app)
                .post('/api/login')
                .send({
                    password: 'anypassword'
                })
                .expect(400);

            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email y password son requeridos');
        });

        it('debería fallar sin password', async () => {
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test@example.com'
                })
                .expect(400);

            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email y password son requeridos');
        });

        it('debería fallar con body vacío', async () => {
            const response = await request(app)
                .post('/api/login')
                .send({})
                .expect(400);

            expect(response.body).toHaveProperty('success', false);
            expect(response.body).toHaveProperty('message', 'Email y password son requeridos');
        });
    });

    describe('Casos edge', () => {
        it('debería manejar caracteres especiales en email', async () => {
            // Registrar usuario con email con caracteres especiales
            const testUser = {
                email: 'test+special@example.com',
                password: 'password123',
                confirmPassword: 'password123'
            };

            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Hacer login exitoso
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test+special@example.com',
                    password: 'password123'
                })
                .expect(200);

            expect(response.body.success).toBe(true);
        });

        it('debería manejar contraseñas con caracteres especiales', async () => {
            // Registrar usuario con contraseña especial
            const testUser = {
                email: 'test@example.com',
                password: 'p@ssw0rd!123',
                confirmPassword: 'p@ssw0rd!123'
            };

            await request(app)
                .post('/api/register')
                .send(testUser)
                .expect(200);

            // Hacer login exitoso
            const response = await request(app)
                .post('/api/login')
                .send({
                    email: 'test@example.com',
                    password: 'p@ssw0rd!123'
                })
                .expect(200);

            expect(response.body.success).toBe(true);
        });
    });
}); 