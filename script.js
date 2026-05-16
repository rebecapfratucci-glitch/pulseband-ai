const button = document.getElementById('btnComprar');

button.addEventListener('click', () => {
    alert('Obrigado pelo interesse no PulseBand AI!');
});


const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100) {
            card.classList.add('show');
        }
    });
});