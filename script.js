// Função interativa para o botão de adoção
function solicitarAdocao(nomePet) {
    alert(`Ficamos felizes com o seu interesse em adotar o(a) ${nomePet}! 🐾\nEm breve entraremos em contato para explicar o processo.`);
}

// Suavizar a rolagens nos links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
    });
});
