const { validatePasswordMatch } = require('../utils/passwordValidator');

describe('validatePasswordMatch', () => {
    describe('Validación de campos vacíos', () => {
        it('debería fallar cuando la primera contraseña está vacía', () => {
            const result = validatePasswordMatch('', 'password123');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Ambas contraseñas son requeridas');
        });

        it('debería fallar cuando la segunda contraseña está vacía', () => {
            const result = validatePasswordMatch('password123', '');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Ambas contraseñas son requeridas');
        });

        it('debería fallar cuando ambas contraseñas están vacías', () => {
            const result = validatePasswordMatch('', '');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Ambas contraseñas son requeridas');
        });

        it('debería fallar cuando la primera contraseña es null', () => {
            const result = validatePasswordMatch(null, 'password123');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Ambas contraseñas son requeridas');
        });

        it('debería fallar cuando la segunda contraseña es undefined', () => {
            const result = validatePasswordMatch('password123', undefined);
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Ambas contraseñas son requeridas');
        });
    });

    describe('Validación de coincidencia de contraseñas', () => {
        it('debería fallar cuando las contraseñas no coinciden', () => {
            const result = validatePasswordMatch('password123', 'password456');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Las contraseñas no coinciden');
        });

        it('debería fallar cuando las contraseñas son diferentes (case sensitive)', () => {
            const result = validatePasswordMatch('Password123', 'password123');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Las contraseñas no coinciden');
        });

        it('debería fallar cuando una contraseña tiene espacios extra', () => {
            const result = validatePasswordMatch('password123', ' password123 ');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Las contraseñas no coinciden');
        });
    });

    describe('Casos exitosos', () => {
        it('debería ser válido cuando las contraseñas coinciden exactamente', () => {
            const result = validatePasswordMatch('password123', 'password123');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería ser válido con contraseñas que contienen caracteres especiales', () => {
            const result = validatePasswordMatch('p@ssw0rd!123', 'p@ssw0rd!123');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería ser válido con contraseñas que contienen espacios', () => {
            const result = validatePasswordMatch('my password 123', 'my password 123');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería ser válido con contraseñas que contienen emojis', () => {
            const result = validatePasswordMatch('password😀123', 'password😀123');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería ser válido con contraseñas que contienen caracteres Unicode', () => {
            const result = validatePasswordMatch('contraseñañáéíóú', 'contraseñañáéíóú');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });
    });

    describe('Casos edge', () => {
        it('debería ser válido con contraseñas de un solo carácter', () => {
            const result = validatePasswordMatch('a', 'a');
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería ser válido con contraseñas muy largas', () => {
            const longPassword = 'a'.repeat(1000);
            const result = validatePasswordMatch(longPassword, longPassword);
            
            expect(result.isValid).toBe(true);
            expect(result.message).toBe('Contraseñas válidas');
        });

        it('debería fallar cuando solo una contraseña tiene espacios', () => {
            const result = validatePasswordMatch('password123', ' password123');
            
            expect(result.isValid).toBe(false);
            expect(result.message).toBe('Las contraseñas no coinciden');
        });
    });
}); 