const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.querySelector('#nome').value.trim();
    const email = document.querySelector('#email').value.trim();
    const mensagem = document.querySelector('#mensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.');
    } else {
        alert('Mensagem enviada com sucesso!');
        formulario.reset();
    }
}
formulario.addEventListener('submit', validarFormulario);

document.addEventListener("DOMContentLoaded", () => {

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.textContent = "☀️";

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light-theme");

    if (body.classList.contains("light-theme")) {
        toggleBtn.textContent = "🌙"; // agora está claro
    } else {
        toggleBtn.textContent = "☀️"; // agora está escuro
    }
});

    const projetos = [
{
    titulo: "Projeto 1: Site de Portfólio",
    descricao: "Desenvolvi este site de portfólio usando HTML, CSS e JavaScript. Ele é responsivo e fácil de navegar.",
    link: "https://github.com/maria04socorro0896-cell"
},
{
    titulo: "Projeto 2: Sistema de Gestão Escolar",
    descricao: "Desenvolvi uma plataforma para gerenciar escolas,facilitando a comunicação entre alunos,professores e responsáveis além de automatizar processos administrativos.",
    link: "https://github.com/maria04socorro0896-cell"
},
    ];

    function renderizarProjetos() {
        const container = document.querySelector('.projetos-container');

        container.innerHTML = "";

        projetos.forEach(projeto => {
            const cardHTML = `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver Projeto no GitHub</a>
            </article>
            `;
            container.innerHTML += cardHTML;
        });
    }

renderizarProjetos();
});