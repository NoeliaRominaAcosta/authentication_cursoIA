// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const errorMessage = document.getElementById('errorMessage');
const submitBtn = document.querySelector('.submit-btn');

// Función para validar email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar error
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

// Función para ocultar error
function hideError(element) {
    element.textContent = '';
    element.style.display = 'none';
}

// Función para mostrar error del servidor
function showServerError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    errorMessage.style.display = 'block';
}

// Función para ocultar error del servidor
function hideServerError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
    errorMessage.style.display = 'none';
}

// Función para validar campo
function validateField(input, errorElement, validationFn, errorMessage) {
    const value = input.value.trim();
    
    if (!value) {
        input.classList.add('error');
        showError(errorElement, 'Este campo es obligatorio');
        return false;
    }
    
    if (validationFn && !validationFn(value)) {
        input.classList.add('error');
        showError(errorElement, errorMessage);
        return false;
    }
    
    input.classList.remove('error');
    hideError(errorElement);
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
    // Ocultar error del servidor cuando el usuario escriba
    hideServerError();
});

// Validación en tiempo real para contraseña
passwordInput.addEventListener('input', function() {
    validateField(
        this, 
        passwordError, 
        null, 
        null
    );
    // Ocultar error del servidor cuando el usuario escriba
    hideServerError();
});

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
        null, 
        null
    );
});

// Manejo del envío del formulario
loginForm.addEventListener('submit', function(e) {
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
        null, 
        null
    );
    
    // Si todos los campos son válidos, procesar el login
    if (isEmailValid && isPasswordValid) {
        // Ocultar errores previos
        hideServerError();
        
        // Mostrar estado de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Enviar datos al servidor
        const formData = {
            email: emailInput.value.trim(),
            password: passwordInput.value
        };
        
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Login exitoso
                hideServerError();
                alert('¡Login exitoso! Redirigiendo...');
                loginForm.reset();
            } else {
                // Error del servidor
                showServerError(data.message || 'Error en el login');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showServerError('Error de conexión. Intenta nuevamente.');
        })
        .finally(() => {
            // Remover estado de carga
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        });
    }
});

// Función para limpiar errores al hacer clic en un campo
function clearErrorsOnFocus(input, errorElement) {
    input.addEventListener('focus', function() {
        this.classList.remove('error');
        hideError(errorElement);
        // También ocultar error del servidor cuando el usuario empiece a escribir
        hideServerError();
    });
}

// Aplicar limpieza de errores a ambos campos
clearErrorsOnFocus(emailInput, emailError);
clearErrorsOnFocus(passwordInput, passwordError);

// Validación adicional para contraseña (mínimo 6 caracteres)
function validatePassword(password) {
    return password.length >= 6;
}

// Agregar validación de longitud mínima para contraseña
passwordInput.addEventListener('input', function() {
    const value = this.value.trim();
    
    if (value && value.length < 6) {
        this.classList.add('error');
        showError(passwordError, 'La contraseña debe tener al menos 6 caracteres');
    } else if (value) {
        this.classList.remove('error');
        hideError(passwordError);
    }
});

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
function resetForm() {
    loginForm.reset();
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
    hideError(emailError);
    hideError(passwordError);
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
}

// Exportar función de reset para uso externo si es necesario
window.resetLoginForm = resetForm; 