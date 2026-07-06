document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formCadastro');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const btnSubmit = document.getElementById('btnSubmit');

    
    const errorEmail = document.getElementById('errorEmail');

    
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    const reqLength = document.getElementById('reqLength');
    const reqCapital = document.getElementById('reqCapital');
    const reqNumber = document.getElementById('reqNumber');
    const reqSpecial = document.getElementById('reqSpecial');
    const msgFinal = document.getElementById('msgFinal');

    
    let isEmailValid = false;
    let isPasswordValid = false;

    
    emailInput.addEventListener('input', () => {
        const emailValue = emailInput.value.trim();
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === "") {
            errorEmail.textContent = "";
            emailInput.classList.remove('input-error', 'input-success');
            isEmailValid = false;
        } else if (!emailRegex.test(emailValue)) {
            errorEmail.textContent = "Por favor, insira um e-mail válido.";
            emailInput.classList.add('input-error');
            emailInput.classList.remove('input-success');
            isEmailValid = false;
        } else {
            errorEmail.textContent = "";
            emailInput.classList.add('input-success');
            emailInput.classList.remove('input-error');
            isEmailValid = true;
        }
        toggleSubmitButton();
    });

    
    passwordInput.addEventListener('input', () => {
        const passwordValue = passwordInput.value;
        
        
        const hasLength = passwordValue.length >= 8;
        const hasCapital = /[A-Z]/.test(passwordValue);
        const hasNumber = /[0-9]/.test(passwordValue);
        const hasSpecial = /[@$!%*?&]/.test(passwordValue);

        
        updateRequirementField(reqLength, hasLength);
        updateRequirementField(reqCapital, hasCapital);
        updateRequirementField(reqNumber, hasNumber);
        updateRequirementField(reqSpecial, hasSpecial);

        
        let score = 0;
        if (hasLength) score++;
        if (hasCapital) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        
        updateStrengthMeter(score, passwordValue.length);

        
        isPasswordValid = hasLength && hasCapital && hasNumber && hasSpecial;
        
        if(isPasswordValid) {
            passwordInput.classList.add('input-success');
            passwordInput.classList.remove('input-error');
        } else if (passwordValue.length > 0) {
            passwordInput.classList.add('input-error');
            passwordInput.classList.remove('input-success');
        } else {
            passwordInput.classList.remove('input-error', 'input-success');
        }

        toggleSubmitButton();
    });

    
    function updateRequirementField(element, isValid) {
        if (isValid) {
            element.classList.remove('invalid');
            element.classList.add('valid');
        } else {
            element.classList.remove('valid');
            element.classList.add('invalid');
        }
    }

    
    function updateStrengthMeter(score, length) {
        if (length === 0) {
            strengthBar.style.width = '0%';
            strengthText.textContent = 'Força da senha';
            strengthText.style.color = '#718096';
            return;
        }

        
        const meterStates = {
            1: { width: '25%', color: '#e53e3e', text: 'Senha Fraca ❌' },
            2: { width: '50%', color: '#dd6b20', text: 'Senha Razoável ⚠️' },
            3: { width: '75%', color: '#3182ce', text: 'Senha Boa 👍' },
            4: { width: '100%', color: '#38a169', text: 'Senha Forte Seguro 💪' }
        };

        const state = meterStates[score] || meterStates[1];
        
        strengthBar.style.width = state.width;
        strengthBar.style.backgroundColor = state.color;
        strengthText.textContent = state.text;
        strengthText.style.color = state.color;
    }

    
    function toggleSubmitButton() {
        
        if (isEmailValid && isPasswordValid) {
            btnSubmit.removeAttribute('disabled');
        } else {
            btnSubmit.setAttribute('disabled', 'true');
        }
    }

    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        
        msgFinal.textContent = "Cadastro realizado com sucesso! Redirecionando...";
        form.reset();
        
        
        emailInput.classList.remove('input-success');
        passwordInput.classList.remove('input-success');
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Força da senha';
        strengthText.style.color = '#718096';
        
        document.querySelectorAll('.requirements li').forEach(li => {
            li.classList.remove('valid');
            li.classList.add('invalid');
        });
        
        isEmailValid = false;
        isPasswordValid = false;
        toggleSubmitButton();
    });
});