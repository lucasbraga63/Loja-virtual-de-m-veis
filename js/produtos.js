const containerProdutos = document.getElementById('produtos')
let produtos = []

async function carregarTudo() {
    const resposta = await fetch('produtos.json');
    produtos = await resposta.json();

    const produtosAleatorios = []
    for (let i = 0; i < 30; i++) {

        const produtoAleatorio = Math.floor(Math.random() * produtos.length)
        produtosAleatorios.push(produtos[produtoAleatorio])
    }

    ExibirProdutos(produtosAleatorios)
}




function ExibirProdutos(listaProdutos = produtos) {

    containerProdutos.innerHTML = '';

    listaProdutos.forEach(produtosLoja => {
        containerProdutos.innerHTML += `
            <div class="cardProduto">
                <div class="imagem">
                    <img src="${produtosLoja.imagem}" alt="imagem">
                </div>

                <div class="informacoes">
                    <h2>${produtosLoja.nome}</h2>
                    <span>R$: ${produtosLoja.preco}</span>
                </div>

                <div class="botao">
                    <button>Ver sobre</button>
                </div>
            </div>
            `
    });
}

const inputBusca = document.getElementById('produtoBuscado');
let tempo = 400;
let timerBusca;

inputBusca.addEventListener('input', () => {
    clearTimeout(timerBusca);

    timerBusca = setTimeout(() => {
        buscarProdutos();
    }, tempo);
});

function buscarProdutos() {
    const termo = inputBusca.value.trim().toLowerCase();
    if (!termo) {

        ExibirProdutos(produtos);
        return;
    }

    const produtosBuscados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    ExibirProdutos(produtosBuscados);
}

carregarTudo();