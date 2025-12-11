function checkPassword() {
            const password = document.getElementById('password').value;
            const result = document.getElementById('result');

            let hasNumber = false;
            let hasSpecialChar = false;
            const specialChars = "!@#$%^&*";

            // Check each character
            for (let i = 0; i < password.length; i++) {
                const char = password[i];
                if (!isNaN(char) && char !== ' ') {
                    hasNumber = true;
                }
                if (specialChars.includes(char)) {
                    hasSpecialChar = true;
                }
            }

            // Check strength
            if (password.length >= 8 && hasNumber && hasSpecialChar) {
                result.textContent = "Strong Password ✅";
                result.style.color = "green";
            } else if (password.length >= 8 && (hasNumber || hasSpecialChar)) {
                result.textContent = "Medium Password ⚠️";
                result.style.color = "orange";
            } else {
                result.textContent = "Weak Password ❌";
                result.style.color = "red";
            }
        }