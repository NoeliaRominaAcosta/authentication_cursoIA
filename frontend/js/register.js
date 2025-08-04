// Elementos del DOM
const registerForm = document.getElementById('registerForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const submitBtn = document.querySelector('.submit-btn');

// Función para validar email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para validar contraseña
function validatePassword(password) {
    return password.length >= 6;
}

// Función para validar confirmación de contraseña
function validatePasswordConfirmation(password, confirmPassword) {
    return password === confirmPassword;
}

// Función para mostrar error
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    element.style.color = '#e74c3c';
}

// Función para mostrar éxito
function showSuccess(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    element.style.color = '#27ae60';
}

// Función para ocultar mensaje
function hideMessage(element) {
    element.textContent = '';
    element.style.display = 'none';
}

// Función para validar campo
function validateField(input, errorElement, validationFn, errorMessage) {
    const value = input.value.trim();
    
    if (!value) {
        input.classList.add('error');
        input.classList.remove('success');
        showError(errorElement, 'Este campo es obligatorio');
        return false;
    }
    
    if (validationFn && !validationFn(value)) {
        input.classList.add('error');
        input.classList.remove('success');
        showError(errorElement, errorMessage);
        return false;
    }
    
    input.classList.remove('error');
    input.classList.add('success');
    hideMessage(errorElement);
    return true;
}

// Validación en tiempo real para email
emailInput.addEventListener('input', function() {
    validateField(
        this, 
        emailError, 
        validateEmail, 
        'Por favor, ingresa un email válido'
    );
});

// Validación en tiempo real para contraseña
passwordInput.addEventListener('input', function() {
    const isValid = validateField(
        this, 
        passwordError, 
        validatePassword, 
        'La contraseña debe tener al menos 6 caracteres'
    );
    
    // Validar confirmación de contraseña cuando cambia la contraseña
    if (confirmPasswordInput.value.trim()) {
        validatePasswordConfirmationField();
    }
});

// Validación en tiempo real para confirmar contraseña
confirmPasswordInput.addEventListener('input', function() {
    validatePasswordConfirmationField();
});

// Función para validar confirmación de contraseña
function validatePasswordConfirmationField() {
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();
    
    if (!confirmPassword) {
        confirmPasswordInput.classList.add('error');
        confirmPasswordInput.classList.remove('success');
        showError(confirmPasswordError, 'Este campo es obligatorio');
        return false;
    }
    
    if (!validatePasswordConfirmation(password, confirmPassword)) {
        confirmPasswordInput.classList.add('error');
        confirmPasswordInput.classList.remove('success');
        showError(confirmPasswordError, 'Las contraseñas no coinciden');
        return false;
    }
    
    confirmPasswordInput.classList.remove('error');
    confirmPasswordInput.classList.add('success');
    showSuccess(confirmPasswordError, '¡Contraseñas coinciden!');
    return true;
}

// Validación al perder el foco
emailInput.addEventListener('blur', function() {
    validateField(
        this, 
        emailError, 
        validateEmail, 
        'Por favor, ingresa un email válido'
    );
});

passwordInput.addEventListener('blur', function() {
    validateField(
        this, 
        passwordError, 
        validatePassword, 
        'La contraseña debe tener al menos 6 caracteres'
    );
});

confirmPasswordInput.addEventListener('blur', function() {
    validatePasswordConfirmationField();
});

// Manejo del envío del formulario
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validar todos los campos
    const isEmailValid = validateField(
        emailInput, 
        emailError, 
        validateEmail, 
        'Por favor, ingresa un email válido'
    );
    
    const isPasswordValid = validateField(
        passwordInput, 
        passwordError, 
        validatePassword, 
        'La contraseña debe tener al menos 6 caracteres'
    );
    
    const isConfirmPasswordValid = validatePasswordConfirmationField();
    
    // Si todos los campos son válidos, procesar el registro
    if (isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // Mostrar estado de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Enviar datos al servidor
        const formData = {
            email: emailInput.value.trim(),
            password: passwordInput.value,
            confirmPassword: confirmPasswordInput.value
        };
        
        console.log('Enviando datos de registro:', formData);
        
        fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Respuesta del servidor:', data);
            if (data.success) {
                alert('¡Registro exitoso! Tu cuenta ha sido creada.');
                registerForm.reset();
                
                // Limpiar clases de estado
                [emailInput, passwordInput, confirmPasswordInput].forEach(input => {
                    input.classList.remove('error', 'success');
                });
                
                [emailError, passwordError, confirmPasswordError].forEach(error => {
                    hideMessage(error);
                });
            } else {
                console.error('Error en el registro:', data.message);
                alert('Error en el registro: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error de conexión:', error);
            alert('Error de conexión. Intenta nuevamente.');
        })
        .finally(() => {
            // Remover estado de carga
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        });
    } else {
        // Mostrar mensaje de error general
        alert('Por favor, corrige los errores en el formulario antes de continuar.');
    }
});

// Función para limpiar errores al hacer clic en un campo
function clearErrorsOnFocus(input, errorElement) {
    input.addEventListener('focus', function() {
        this.classList.remove('error');
        hideMessage(errorElement);
    });
}

// Aplicar limpieza de errores a todos los campos
clearErrorsOnFocus(emailInput, emailError);
clearErrorsOnFocus(passwordInput, passwordError);
clearErrorsOnFocus(confirmPasswordInput, confirmPasswordError);

// Prevenir envío con Enter si hay errores
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const hasErrors = document.querySelectorAll('.error').length > 0;
        if (hasErrors) {
            e.preventDefault();
        }
    }
});

// Función para resetear el formulario
function resetRegisterForm() {
    registerForm.reset();
    [emailInput, passwordInput, confirmPasswordInput].forEach(input => {
        input.classList.remove('error', 'success');
    });
    [emailError, passwordError, confirmPasswordError].forEach(error => {
        hideMessage(error);
    });
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
}

// Exportar función de reset para uso externo si es necesario
window.resetRegisterForm = resetRegisterForm;

// Validación adicional: mostrar fortaleza de contraseña
function checkPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    return strength;
}

// Agregar indicador de fortaleza de contraseña (opcional)
passwordInput.addEventListener('input', function() {
    const strength = checkPasswordStrength(this.value);
    const strengthText = strength < 2 ? 'Débil' : strength < 4 ? 'Media' : 'Fuerte';
    
    // Puedes agregar aquí un indicador visual de fortaleza si lo deseas
    console.log(`Fortaleza de contraseña: ${strengthText}`);
});

// Validación de caracteres especiales en contraseña (opcional)
function validatePasswordComplexity(password) {
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);
    
    return hasLower && hasUpper && hasNumber && hasSpecial;
}

// Agregar validación de complejidad si se desea
passwordInput.addEventListener('blur', function() {
    const password = this.value.trim();
    if (password && !validatePasswordComplexity(password)) {
        showError(passwordError, 'La contraseña debe contener mayúsculas, minúsculas, números y caracteres especiales');
        this.classList.add('error');
        this.classList.remove('success');
    }
}); 