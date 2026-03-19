const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const id = params.get('id');

const container = document.getElementById("container");

// Busca os detalhes do livro
fetch("http://localhost:3000/livros/" + id)
    .then(response => response.json())
    .then(livro => {
        // Ajusta o título da página
        document.title = livro.nome;

        // Cria os elementos
        const div = document.createElement("div");
        const div2 = document.createElement("div");

        const nome = document.createElement("h2");
        const imagem = document.createElement("img");
        const preco = document.createElement("p");
        const descricao = document.createElement("p");
        const btnExcluir = document.createElement("button");

        // Preenche os dados (Corrigido: livro.nome em vez de none)
        nome.innerText = livro.nome;
        preco.innerText = "R$ " + livro.preco;
        imagem.src = livro.imagem;
        descricao.innerText = livro.descricao;

        // Configura o botão de excluir
        btnExcluir.setAttribute("id", "btnExcluir");
        btnExcluir.innerText = "Excluir";
        btnExcluir.addEventListener("click", () => {
            fetchExcluir();
        });

        // Monta a estrutura (A ordem importa para o seu CSS!)
        div.appendChild(imagem);

        div2.appendChild(nome);
        div2.appendChild(preco);
        div2.appendChild(descricao);
        div2.appendChild(btnExcluir);

        container.appendChild(div);
        container.appendChild(div2);
    })
    .catch(error => console.error("Erro ao carregar livro:", error));

// FUNÇÃO FORA DO FETCH (Escopo Global)
function fetchExcluir() {
    if (confirm("Deseja mesmo excluir este livro?")) {
        fetch("http://localhost:3000/livros/" + id, {
            method: "DELETE"
        })
        .then(response => {
            if (response.ok) {
                alert("Livro excluído com sucesso!");
                window.location.href = "index.html";
            } else {
                alert("Erro ao excluir.");
            }
        })
        .catch(error => console.error("Erro no DELETE:", error));
    }
}