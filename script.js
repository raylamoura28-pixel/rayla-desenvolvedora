const meusProjetos = [
    {
        nome: "EcoStore Online",
        descricao: "Um e-commerce focado em produtos sustentáveis com carrinho de compras funcional.",
        tecnologia: "HTML, CSS e JavaScript"
    },
    {
        nome: "App Vida Saudável",
        descricao: "Sistema para controle de hábitos diários e lembrete de ingestão de água.",
        tecnologia: "React e Node.js"
    },
    {
        nome: "Guia Turístico Piauí",
        descricao: "Portal responsivo apresentando os principais pontos turísticos do estado.",
        tecnologia: "CSS Grid e Flexbox"
    }
];

function carregarProjetos() {
    const listaProjetos = document.getElementById('lista-projetos');

    meusProjetos.forEach(projeto => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h3>${projeto.nome}</h3>
            <p>${projeto.descricao}</p>
            <small><strong>Tecnologias:</strong> ${projeto.tecnologia}</small>
        `;

        listaProjetos.appendChild(card);
    });
}

window.onload = carregarProjetos;