document.addEventListener("DOMContentLoaded", () => {
    fetch('products.json')
        .then(response => {

            if (!response.ok) {
                throw new Error('Не удалось загрузить товары');
            }

            return response.json();
        })
        .then(data => {



            let clothingHTML = '';
            data.clothing.forEach(product => {
                clothingHTML += createProductCard(product);
            });

            if (clothingRow) clothingRow.innerHTML = clothingHTML;


            let shoesHTML = '';
            data.shoes.forEach(product => {
                shoesHTML += createProductCard(product);
            });

            if (shoesRow) shoesRow.innerHTML = shoesHTML;


            runScrollAnimations();
        })


    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
        }
    );


    const elementsToReveal = document.querySelectorAll(
        ".card, .tovar-text, #video h3, .collection-img"
    );


    elementsToReveal.forEach((el) => {
        el.classList.add("reveal-on-scroll");
        observer.observe(el);
    });

    const savedEmail = localStorage.getItem("userEmail");


    const welcomeSpan = document.getElementById("welcome-message");


    if (savedEmail && welcomeSpan) {

        welcomeSpan.innerText = "Добро пожаловать, " + savedEmail;
    }

});