const containerProdutos = document.querySelector('.produtos')

async function rodarImagens() {
  const resposta = await fetch('produtos.json');
  const produtos = await resposta.json();

  console.log(produtos)

  for (let i = 0; i < 10; i++) {
    
    const produtoAleatorio = Math.floor(Math.random() * produtos.length)
    const produtoEscolhido = produtos[produtoAleatorio]
    console.log(produtoEscolhido)
    containerProdutos.innerHTML += `
    <div>
        <img src="${produtoEscolhido.imagem}" alt="imagem">
    </div>
    `
  }
}

rodarImagens()
