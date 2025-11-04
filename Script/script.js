document.addEventListener('DOMContentLoaded', () => {
  let carrinho = [];

  const dom = {
    botoesAdicionar: document.querySelectorAll('.btn-adicionar'),
    contador: document.getElementById('contador-carrinho'),
    carrinhoBtn: document.getElementById('carrinho'),
    nav: document.querySelector('nav'),
    buscaInput: document.getElementById('busca')
  };

  const painelCarrinho = document.createElement('div');
  painelCarrinho.id = 'painel-carrinho';
  painelCarrinho.innerHTML = `
    <h3 style="margin-bottom: 20px">🛒 Carrinho</h3>
    <table id="tabela-carrinho"></table>
    <p id="total" style="margin-top: 20px; font-weight: bold;">Total: R$ 0,00</p>
    <button id="fechar-carrinho" style="margin-top: 20px; padding: 10px 20px; background-color: red; color: white; border: none; cursor: pointer;">Fechar</button>
  `;
  Object.assign(painelCarrinho.style, {
    position: 'fixed',
    bottom: '-100%',
    right: '0',
    width: '20vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.95)',
    padding: '20px',
    color: '#fff',
    zIndex: 9999,
    overflowY: 'auto',
    transition: 'bottom 0.5s ease'
  });
  document.body.appendChild(painelCarrinho);

  const tabelaCarrinho = painelCarrinho.querySelector('#tabela-carrinho');
  const totalElement = painelCarrinho.querySelector('#total');

  function atualizarCarrinho() {
    tabelaCarrinho.innerHTML = '';
    let total = 0;
    carrinho.forEach((item, index) => {
      const linha = document.createElement('tr');
      linha.innerHTML = `
        <td><img src="${item.imagem}" style="width: 80px;"></td>
        <td style="padding: 10px">${item.nome}</td>
        <td>R$ ${item.preco.toFixed(2)}</td>
        <td><button class="remover" data-index="${index}" style="padding:5px; background:gray; color:white;">Remover</button></td>
      `;
      tabelaCarrinho.appendChild(linha);
      total += item.preco;
    });

    dom.contador.textContent = carrinho.length;
    totalElement.textContent = `Total: R$ ${total.toFixed(2)}`;

    painelCarrinho.style.bottom = carrinho.length > 0 ? '0' : '-100%';

    painelCarrinho.querySelectorAll('.remover').forEach(btn => {
      btn.addEventListener('click', () => {
        carrinho.splice(btn.dataset.index, 1);
        atualizarCarrinho();
      });
    });
  }

  function initCarrinho() {
    dom.botoesAdicionar.forEach(botao => {
      botao.addEventListener('click', () => {
        const produto = botao.closest('.produto');
        const nome = produto.dataset.nome;
        const precoTexto = produto.querySelector('p').textContent;
        const preco = parseFloat(precoTexto.replace('R$', '').replace('.', '').replace(',', '.'));
        const imagem = produto.querySelector('img').src;
        carrinho.push({ nome, preco, imagem });
        atualizarCarrinho();
      });
    });

    painelCarrinho.querySelector('#fechar-carrinho').addEventListener('click', () => {
      painelCarrinho.style.bottom = '-100%';
    });

    dom.carrinhoBtn.addEventListener('click', () => {
      if (painelCarrinho.style.bottom === '0px' || painelCarrinho.style.bottom === '0') {
        painelCarrinho.style.bottom = '-100%';
      } else if (carrinho.length > 0) {
        painelCarrinho.style.bottom = '0';
      }
    });
  }

  function initFiltros() {
    const select = document.createElement('select');
    select.id = 'filtro-tipo';
    select.innerHTML = `
      <option value="">Filtrar por categoria</option>
      <option value="Super Esportiva">Super Esportiva</option>
      <option value="Naked">Naked</option>
      <option value="Custom">Custom</option>
      <option value="Trail">Trail</option>
      <option value="Sport Touring">Sport Touring</option>
    `;
    dom.nav.insertBefore(select, dom.nav.firstChild);

    select.addEventListener('change', () => {
      const tipo = select.value;
      document.querySelectorAll('.produto').forEach(p => {
        const categoria = p.querySelector('h2').textContent;
        p.style.display = !tipo || categoria === tipo ? 'block' : 'none';
      });
    });

    dom.buscaInput.addEventListener('input', () => {
      const termo = dom.buscaInput.value.toLowerCase();
      document.querySelectorAll('.produto').forEach(p => {
        const nome = p.dataset.nome.toLowerCase();
        p.style.display = nome.includes(termo) ? 'block' : 'none';
      });
    });

    document.getElementById('btn-limpar').addEventListener('click', () => {
      document.querySelectorAll('.produto').forEach(p => p.style.display = 'block');
      dom.buscaInput.value = '';
      select.value = '';
    });
  }

  initCarrinho();
  initFiltros();
});
