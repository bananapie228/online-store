document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registration-form");
    const email = document.getElementById("email");
    const password = document.getElementById("psw");
    const passwordRepeat = document.getElementById("psw-repeat");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        validateInputs();
    });


    const setError = (inputElement, message) => {
        const formControl = inputElement.parentElement;
        const errorMessage = formControl.querySelector(".error-message");

        errorMessage.innerText = message;
        formControl.classList.add("error");
        formControl.classList.remove("success");
    };

    const setSuccess = (inputElement) => {
        const formControl = inputElement.parentElement;
        const errorMessage = formControl.querySelector(".error-message");

        errorMessage.innerText = "";
        formControl.classList.add("success");
        formControl.classList.remove("error");
    };

    const isValidEmail = (email) => {
        const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return re.test(String(email).toLowerCase());
    };

    const validateInputs = () => {
        // Получаем значения из полей (и убираем пробелы по краям)
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();
        const passwordRepeatValue = passwordRepeat.value.trim();

        let isFormValid = true; // Считаем, что форма валидна по умолчанию

        if (emailValue === "") {
            setError(email, "Email не может быть пустым");
            isFormValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(email, "Введите корректный Email (например, user@domain.com)");
            isFormValid = false;
        } else {
            setSuccess(email);
        }

        if (passwordValue === "") {
            setError(password, "Пароль не может быть пустым");
            isFormValid = false;
        } else if (passwordValue.length < 8) {
            setError(password, "Пароль должен быть не менее 8 символов");
            isFormValid = false;
        } else {
            setSuccess(password);
        }

        if (passwordRepeatValue === "") {
            setError(passwordRepeat, "Подтвердите ваш пароль");
            isFormValid = false;
        } else if (passwordRepeatValue !== passwordValue) {
            setError(passwordRepeat, "Пароли не совпадают!");
            isFormValid = false;
        } else {
            if (passwordValue.length >= 8) {
                setSuccess(passwordRepeat);
            }
        }


        if (isFormValid) {
            alert("Регистрация прошла успешно!");
            localStorage.setItem('userEmail', emailValue);

        }
    };
});