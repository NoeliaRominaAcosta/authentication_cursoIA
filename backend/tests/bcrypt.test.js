const bcrypt = require('bcrypt');

describe('bcrypt - Encriptación y Validación de Contraseñas', () => {
    describe('Encriptación de contraseñas', () => {
        it('debería encriptar una contraseña con salt de 10 rounds', async () => {
            const password = 'miContraseña123';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            
            // Verificar que el hash no sea igual a la contraseña original
            expect(hashedPassword).not.toBe(password);
            
            // Verificar que el hash tenga el formato correcto de bcrypt
            expect(hashedPassword).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/);
            
            // Verificar que el hash comience con $2b$10$ (bcrypt con 10 rounds)
            expect(hashedPassword).toMatch(/^\$2b\$10\$/);
        });

        it('debería generar hashes diferentes para la misma contraseña', async () => {
            const password = 'miContraseña123';
            const saltRounds = 10;
            
            const hash1 = await bcrypt.hash(password, saltRounds);
            const hash2 = await bcrypt.hash(password, saltRounds);
            
            // Los hashes deberían ser diferentes debido al salt aleatorio
            expect(hash1).not.toBe(hash2);
        });

        it('debería encriptar contraseñas con caracteres especiales', async () => {
            const password = 'p@ssw0rd!123#$%^&*()';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            
            expect(hashedPassword).not.toBe(password);
            expect(hashedPassword).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/);
        });

        it('debería encriptar contraseñas vacías', async () => {
            const password = '';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            
            expect(hashedPassword).not.toBe(password);
            expect(hashedPassword).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/);
        });
    });

    describe('Validación de contraseñas con bcrypt.compare', () => {
        it('debería validar correctamente una contraseña encriptada', async () => {
            const password = 'miContraseña123';
            const saltRounds = 10;
            
            // Encriptar la contraseña
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            
            // Validar la contraseña original
            const isValid = await bcrypt.compare(password, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería rechazar una contraseña incorrecta', async () => {
            const originalPassword = 'miContraseña123';
            const wrongPassword = 'contraseñaIncorrecta';
            const saltRounds = 10;
            
            // Encriptar la contraseña original
            const hashedPassword = await bcrypt.hash(originalPassword, saltRounds);
            
            // Intentar validar con contraseña incorrecta
            const isValid = await bcrypt.compare(wrongPassword, hashedPassword);
            
            expect(isValid).toBe(false);
        });

        it('debería validar contraseñas con caracteres especiales', async () => {
            const password = 'p@ssw0rd!123#$%^&*()';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const isValid = await bcrypt.compare(password, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería validar contraseñas vacías', async () => {
            const password = '';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const isValid = await bcrypt.compare(password, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería rechazar contraseña vacía contra hash de contraseña no vacía', async () => {
            const password = 'miContraseña123';
            const emptyPassword = '';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const isValid = await bcrypt.compare(emptyPassword, hashedPassword);
            
            expect(isValid).toBe(false);
        });
    });

    describe('Flujo completo de registro y login', () => {
        it('debería simular el flujo completo de registro y login', async () => {
            // Simular registro
            const userPassword = 'miContraseñaSegura123';
            const saltRounds = 10;
            
            // Encriptar contraseña durante el registro
            const hashedPassword = await bcrypt.hash(userPassword, saltRounds);
            
            // Verificar que la contraseña esté encriptada
            expect(hashedPassword).not.toBe(userPassword);
            expect(hashedPassword).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/);
            
            // Simular login - validar contraseña
            const loginPassword = 'miContraseñaSegura123';
            const isLoginValid = await bcrypt.compare(loginPassword, hashedPassword);
            
            expect(isLoginValid).toBe(true);
        });

        it('debería fallar el login con contraseña incorrecta en el flujo completo', async () => {
            // Simular registro
            const userPassword = 'miContraseñaSegura123';
            const saltRounds = 10;
            
            // Encriptar contraseña durante el registro
            const hashedPassword = await bcrypt.hash(userPassword, saltRounds);
            
            // Simular login con contraseña incorrecta
            const wrongLoginPassword = 'contraseñaIncorrecta';
            const isLoginValid = await bcrypt.compare(wrongLoginPassword, hashedPassword);
            
            expect(isLoginValid).toBe(false);
        });
    });

    describe('Diferentes salt rounds', () => {
        it('debería funcionar con diferentes valores de salt rounds', async () => {
            const password = 'miContraseña123';
            
            // Probar con diferentes salt rounds
            const rounds = [5, 10, 12];
            
            for (const saltRounds of rounds) {
                const hashedPassword = await bcrypt.hash(password, saltRounds);
                const isValid = await bcrypt.compare(password, hashedPassword);
                
                expect(hashedPassword).toMatch(new RegExp(`^\\$2[aby]\\$${saltRounds}\\$`));
                expect(isValid).toBe(true);
            }
        });

        it('debería generar hashes más lentos con más salt rounds', async () => {
            const password = 'miContraseña123';
            
            const startTime5 = Date.now();
            await bcrypt.hash(password, 5);
            const time5 = Date.now() - startTime5;
            
            const startTime10 = Date.now();
            await bcrypt.hash(password, 10);
            const time10 = Date.now() - startTime10;
            
            // Con más rounds debería tomar más tiempo
            expect(time10).toBeGreaterThan(time5);
        });
    });

    describe('Casos edge y seguridad', () => {
        it('debería manejar contraseñas muy largas', async () => {
            const longPassword = 'a'.repeat(1000);
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(longPassword, saltRounds);
            const isValid = await bcrypt.compare(longPassword, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería manejar contraseñas con emojis', async () => {
            const passwordWithEmoji = 'miContraseña😀123';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(passwordWithEmoji, saltRounds);
            const isValid = await bcrypt.compare(passwordWithEmoji, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería manejar contraseñas con caracteres Unicode', async () => {
            const unicodePassword = 'contraseñañáéíóúüÑÁÉÍÓÚÜ';
            const saltRounds = 10;
            
            const hashedPassword = await bcrypt.hash(unicodePassword, saltRounds);
            const isValid = await bcrypt.compare(unicodePassword, hashedPassword);
            
            expect(isValid).toBe(true);
        });

        it('debería rechazar hash inválido', async () => {
            const password = 'miContraseña123';
            const invalidHash = 'hash_invalido';
            
            // Esto debería lanzar un error o devolver false
            try {
                const isValid = await bcrypt.compare(password, invalidHash);
                expect(isValid).toBe(false);
            } catch (error) {
                expect(error).toBeDefined();
            }
        });
    });
}); 