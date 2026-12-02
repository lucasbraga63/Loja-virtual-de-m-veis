const header = document.querySelector('header')

header.innerHTML = `
 <div class="logo">
            <img src="assets/iconeLogo.png" alt="icon">
            <h1>WESTWING</h1>
        </div>

        <div class="controles">
            <div class="input">
                <input type="text" placeholder="Pesquisa de Produtos">
                <img src="assets/lupa.png" alt="icon">
            </div>

            <div class="botoes">
                <button><img src="assets/people.png" alt="icon"></button>
                <button><img src="assets/favorite.png" alt="icon"></button>
                <button><img src="assets/work.png" alt="icon"></button>
            </div>
        </div>
`