
const WHATSAPP = '5512999999999'; // troque pelo número da Dona Marta 

const produtos = [
  { id: 1, categoria: 'doces', nome: 'Brigadeiro Gourmet', descricao: 'Chocolate belga, granulado fino.', preco: 3.5, unidade: 'un.', img: 'brigadeiro.jpg' },
  { id: 2, categoria: 'doces', nome: 'Bolo de Pote', descricao: 'Camadas de massa e recheio cremoso.', preco: 12, unidade: 'un.', img: 'bolo-pote.jpg' },
  { id: 3, categoria: 'doces', nome: 'Pudim de Leite', descricao: 'Clássico, cremoso e com calda de caramelo.', preco: 45, unidade: 'inteiro', img: 'pudim.jpg' },
  { id: 4, categoria: 'salgados', nome: 'Coxinha (cento)', descricao: 'Frango com catupiry, massa macia.', preco: 120, unidade: 'cento', img: 'coxinha.jpg' },
  { id: 5, categoria: 'salgados', nome: 'Empada (cento)', descricao: 'Massa amanteigada, recheio de palmito.', preco: 130, unidade: 'cento', img: 'empada.jpg' },
  { id: 6, categoria: 'salgados', nome: 'Quibe (cento)', descricao: 'Carne temperada com hortelã.', preco: 125, unidade: 'cento', img: 'quibe.jpg' },
  { id: 7, categoria: 'kits', nome: 'Kit Festa 25 pessoas', descricao: '125 salgados e 50 doces variados.', preco: 290, unidade: 'kit', img: 'kit25.jpg' },
  { id: 8, categoria: 'kits', nome: 'Kit Lanche Rápido', descricao: '30 salgados + 1 bolo de pote.', preco: 75, unidade: 'kit', img: 'kit-lanche.png' }
];

let pedido = []; // cada item: { id, qtd }


function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// imagem de reserva caso a foto não exista na pasta
const reserva = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='160'><rect width='100%' height='100%' fill='#f1d9b5'/><text x='50%' y='55%' font-size='56' text-anchor='middle'>🍰</text></svg>");

// ===== catálago =====
const lista = document.getElementById('listaProdutos');

function mostrarProdutos(filtro) {
  lista.innerHTML = '';
  produtos
    .filter(p => filtro === 'todos' || p.categoria === filtro)
    .forEach(p => {
      lista.innerHTML += `
        <article class="produto">
          <img src="assets/img/${p.img}" alt="Foto de ${p.nome}" loading="lazy" onerror="this.onerror=null;this.src='${reserva}'">
          <div class="corpo">
            <h3>${p.nome}</h3>
            <p>${p.descricao}</p>
            <span class="preco">${formatarPreco(p.preco)} / ${p.unidade}</span>
            <button class="btn btn-dourado mt-2" onclick="adicionar(${p.id})">Adicionar ao pedido</button>
          </div>
        </article>`;
    });
}

// botões de filtro
document.querySelectorAll('.btn-filtro').forEach(botao => {
  botao.addEventListener('click', () => {
    document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
    botao.classList.add('active');
    mostrarProdutos(botao.dataset.filtro);
  });
});

// ===== carrinho =====
function adicionar(id) {
  const item = pedido.find(i => i.id === id);
  if (item) { item.qtd++; } else { pedido.push({ id: id, qtd: 1 }); }
  atualizarPedido();
}

function alterarQtd(id, mudanca) {
  const item = pedido.find(i => i.id === id);
  item.qtd += mudanca;
  if (item.qtd <= 0) { pedido = pedido.filter(i => i.id !== id); }
  atualizarPedido();
}

function atualizarPedido() {
  const ul = document.getElementById('itensPedido');
  ul.innerHTML = '';
  let total = 0;

  pedido.forEach(item => {
    const p = produtos.find(prod => prod.id === item.id);
    total += p.preco * item.qtd;
    ul.innerHTML += `
      <li>
        <span>${p.nome}</span>
        <span class="qtd">
          <button class="btn btn-sm btn-outline-secondary" onclick="alterarQtd(${p.id}, -1)" aria-label="Diminuir">−</button>
          ${item.qtd}
          <button class="btn btn-sm btn-outline-secondary" onclick="alterarQtd(${p.id}, 1)" aria-label="Aumentar">+</button>
        </span>
      </li>`;
  });

  document.getElementById('totalPedido').textContent = formatarPreco(total);
  document.getElementById('pedidoVazio').style.display = pedido.length ? 'none' : 'block';
  document.getElementById('btnEnviar').disabled = pedido.length === 0;
}

document.getElementById('btnLimpar').addEventListener('click', () => {
  pedido = [];
  atualizarPedido();
});

// gera o link do WhatsApp com a mensagem pronta
document.getElementById('btnEnviar').addEventListener('click', () => {
  let mensagem = 'Olá, Marta! Gostaria de fazer a seguinte encomenda:\n\n';
  let total = 0;
  pedido.forEach(item => {
    const p = produtos.find(prod => prod.id === item.id);
    const subtotal = p.preco * item.qtd;
    total += subtotal;
    mensagem += `• ${item.qtd}x ${p.nome} - ${formatarPreco(subtotal)}\n`;
  });
  mensagem += `\n*Total: ${formatarPreco(total)}*`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, '_blank');
});

// ===== modo claro/escuro =====
const btnTema = document.getElementById('btnTema');
function aplicarTema(escuro) {
  document.body.classList.toggle('escuro', escuro);
  btnTema.textContent = escuro ? '☀️' : '🌙';
}
aplicarTema(localStorage.getItem('tema') === 'escuro');
btnTema.addEventListener('click', () => {
  const escuro = !document.body.classList.contains('escuro');
  aplicarTema(escuro);
  localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
});

// ===== calculadora =====
document.getElementById('btnCalcular').addEventListener('click', () => {
  const n = parseInt(document.getElementById('convidados').value);
  const saida = document.getElementById('resultadoCalc');
  if (!n || n < 1) {
    saida.textContent = 'Digite um número válido de convidados.';
    return;
  }
  saida.textContent = `Para ${n} convidados, sugerimos ${n * 10} salgados (${Math.ceil(n * 10 / 100)} cento(s)) e ${n * 5} doces.`;
});

// ===== inicialização =====
mostrarProdutos('todos');
atualizarPedido();