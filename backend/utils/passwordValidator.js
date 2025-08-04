/**
 * Valida que dos contraseñas coincidan y que no estén vacías
 * @param {string} password - Primera contraseña
 * @param {string} confirmPassword - Segunda contraseña (confirmación)
 * @returns {object} - Objeto con resultado de validación
 */
function validatePasswordMatch(password, confirmPassword) {
    // Verificar que ambos campos no estén vacíos
    if (!password || !confirmPassword) {
        return {
            isValid: false,
            message: 'Ambas contraseñas son requeridas'
        };
    }

    // Verificar que las contraseñas coincidan
    if (password !== confirmPassword) {
        return {
            isValid: false,
            message: 'Las contraseñas no coinciden'
        };
    }

    // Si pasa todas las validaciones
    return {
        isValid: true,
        message: 'Contraseñas válidas'
    };
}

module.exports = {
    validatePasswordMatch
}; 