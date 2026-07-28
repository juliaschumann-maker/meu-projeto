// Função para simular a intenção de adoção
function solicitarAdocao(nomePet) {
    alert(`Ficamos muito felizes pelo seu interesse em adotar o(a) ${nomePet}! 🐾\n\nEm breve entraremos em contato para explicar o processo de adoção responsável.`);
}

// Suavizar a navegação ao clicar nos links do menu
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
