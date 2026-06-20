/**
 * LISTA DE CATEGORIAS
 * Você pode editar, remover ou adicionar novas categorias aqui.
 * A primeira categoria deve ser "Todas" para mostrar todos os produtos.
 */
const categorias = [
    'Todas',
    'Cuecas Esportivas',
    'Cuecas para o Dia a Dia',
    'Cuecas Sensuais',
    'Cuecas Importadas',
    'Kits e Combos'
];

// Categoria selecionada no momento
let categoriaAtiva = 'Todas';

/**
 * LISTA DE PRODUTOS
 * Para adicionar um novo produto, copie o bloco abaixo e cole dentro
 * do array "produtos", depois do último item.
 * Não esqueça de colocar uma vírgula após o item anterior!
 *
 * {
 *     imagem: 'URL_DA_IMAGEM_DO_PRODUTO',
 *     titulo: 'NOME_DO_PRODUTO',
 *     categoria: 'NOME_DA_CATEGORIA', // deve existir na lista acima
 *     preco: 'R$ 99,90',
 *     vendas: 150,                 // opcional
 *     avaliacao: 4.8,              // opcional
 *     desconto: '50% OFF',         // opcional
 *     indicado: true,              // opcional
 *     comissao: 'Taxa de comissão 3%', // opcional
 *     linkShopee: 'LINK_DO_PRODUTO_NA_SHOPEE'
 * }
 */
const produtos = [
  {
    // Card 1 - Produto real
    imagem: "images/miniaturasProdutos/cueca1.png",
    titulo:
      "Kit 3 Cuecas Adulto Slip Masculina Lisa Cueca Microfibra Moda Underwear",
    categoria: "Kits e Combos",
    preco: "R$ 39,90",
    vendas: "10mil+",
    avaliacao: 4.6,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/80AR9Pkczq",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa2.webp",
    titulo:
      "Calças masculinas respiráveis de cintura baixa cuecas de algodão da moda Design roupa íntima estilo masculino",
    categoria: "Kits e Combos",
    preco: "R$32,89",
    vendas: 133,
    avaliacao: 4.6,
    desconto: "50% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/9AMPcDMUs7",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa3.webp",
    titulo:
      "SEOBEAN SEOBEAN Cuecas boxer masculinas moda xadrez U convexo roupa íntima masculina da moda boa galo cuecas boxer masculina",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$50,11",
    vendas: 0,
    avaliacao: 4.5,
    desconto: "30% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/7VEBcaX53r",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa4.webp",
    titulo:
      "Yoomi Iceman Roupa Íntima Masculina De Alta Qualidade Cuecas Boxer Masculinas Da Moda Curta",
    categoria: "Cuecas Esportivas",
    preco: "R$33,00",
    vendas: 87,
    avaliacao: 4.8,
    desconto: "20% OFF",
    indicado: false,
    linkShopee: "https://s.shopee.com.br/AKYN4HyY8P",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa5.webp",
    titulo:
      "Kit 12 Cuecas Box Boxer Infantil Juvenil MEN Criança Bebê Masculino Tam 02 a 10 Anos",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$58,90",
    vendas: "3mil+ ",
    avaliacao: 4.9,
    desconto: "15% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/9AMPgXFV91",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa6.webp",
    titulo:
      "Homens De Alta Qualidade Design U-Convex Moda Juvenil Respirável Cor Sólida Separação Interna Confortável 1051-TKC",
    categoria: "Cuecas Esportivas",
    preco: "R$28,97",
    vendas: "1mil+ ",
    avaliacao: 4.8,
    desconto: "40% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/80ASIkkFoY",
  },
  // Abaixo estão os produtos que antes eram gerados automaticamente como "extras".
  // Agora você pode editar cada um individualmente, incluindo imagem e link da Shopee.
  {
    imagem: "./images/miniaturasProdutos/ropa7.webp",
    titulo:
      "Kit 5 Cueca Box Boxer Infantil Sublimada Personagem Desenho Menino Criança Masculina Microfibra",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$33,99",
    vendas: 405,
    avaliacao: 4.9,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/5q5xjn2Fbs",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa8.webp",
    titulo: "Calça Térmica Segunda Pele Proteção Uv Masculina MVB Modas",
    categoria: "Cuecas Esportivas",
    preco: "R$29,90",
    vendas: "4mil+",
    avaliacao: 4.5,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/7VEBj3D3bl",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa9.webp",
    titulo:
      "Cor sólida algodão novo estilo masculino pele-amigável roupa interior macio respirável juventude confortável Briefs A639",
    categoria: "Cuecas Sensuais",
    preco: "R$25,76",
    vendas: "102",
    avaliacao: 5,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/2LW5a2KbkC",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa10.webp",
    titulo:
      "Cuecas masculinas de cintura baixa malha de seda gelo roupa interior masculina respirável novo estilo Sexy",
    categoria: "Cuecas Sensuais",
    preco: "R$29,80",
    vendas: 180,
    avaliacao: 4.6,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/4LH9xvWyMS",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa11.webp",
    titulo:
      "Kit 3 e 2 Cuecas Boxer Plus Size Masculinas em Algodão – Conforto e Estilo",
    categoria: "Cuecas Importadas",
    preco: "R$31,69",
    vendas: 343,
    avaliacao: 4.4,
    desconto: "50% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/8pjZKriRhs",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa12.webp",
    titulo:
      "Cueca Boxer Masculina D’Mav Premium – Conforto, Estilo e Performance no Dia a Dia",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$14,90",
    vendas: 150,
    avaliacao: 4.5,
    desconto: null,
    indicado: true,
    linkShopee: "https://s.shopee.com.br/902zXVUvbP",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa13.webp",
    titulo:
      "Promoção Kit 3 Samba Canção WLS Modas Malha Masculina Dormir Verão",
    categoria: "Cuecas Esportivas",
    preco: "R$42,90",
    vendas: 88,
    avaliacao: 4.8,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/8ATsYCSRfz",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa14.webp",
    titulo:
      "Camisa Térmica Proteção Uv 50+ Segunda Pele Camiseta Blusa Malha Fria Unissex Academia Manga masculina Longa Moda fenix",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$29,00",
    vendas: 110,
    avaliacao: 4.6,
    desconto: "50% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/4qDQaXb3Ee",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa15.webp",
    titulo: "Promoção Calça Térmica WLS Modas Masculina Com Proteção UV",
    categoria: "Cuecas Esportivas",
    preco: "R$38,90",
    vendas: 45,
    avaliacao: 4.9,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/8KnIknBXAP",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa16.webp",
    titulo:
      "Melana Kit 3 Cuecas Boxer Microfibra Cuecas Boxer Masculina com Forro 100% Algodão Antibacteriano Estilo Listrado",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$50,99",
    vendas: 300,
    avaliacao: 5.0,
    desconto: "20% OFF",
    indicado: false,
    linkShopee: "https://s.shopee.com.br/1VwycmWotY",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa17.webp",
    titulo:
      "Kit 2 Cueca Boxer Box Men Sport Importada Conforto Top Masculina Moda Intima",
    categoria: "Cuecas Sensuais",
    preco: "R$15,90",
    vendas: 194,
    avaliacao: 4.7,
    desconto: "27% OFF",
    indicado: true,
    linkShopee: "https://s.shopee.com.br/70HvB9nPqI",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa18.webp",
    titulo:
      "Kit 3 Cueca Escolar Box Boxer Juvenil Tecido Conforto Moda Masculina Menino Kids",
    categoria: "Cuecas para o Dia a Dia",
    preco: "R$15,99",
    vendas: 76,
    avaliacao: 4.4,
    desconto: null,
    indicado: false,
    linkShopee: "https://s.shopee.com.br/70HvBPJmlN",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa19.webp",
    titulo:
      "SEOBEAN SEOBEAN Roupa íntima masculina Sexy U convexo bolsa Boxer confortável algodão na moda roupa íntima masculina cinta elástica respirável 1051-TKC",
    categoria: "Cuecas Esportivas",
    preco: "R$50,11",
    vendas: 134,
    avaliacao: 4.8,
    desconto: "30% OFF",
    indicado: false,
    linkShopee: "https://s.shopee.com.br/AKYN9fH3xC",
  },
  {
    imagem: "./images/miniaturasProdutos/ropa20.webp",
    titulo:
      "Sexy Bikini Roupa Interior Leve De Secagem Rápida Triângulo Cor Sólida Cintura Baixa Respirável Casual Moda AD325",
    categoria: "Cuecas Importadas",
    preco: "R$21,08",
    vendas: 58,
    avaliacao: 4.7,
    desconto: null,
    indicado: true,
    linkShopee: "https://s.shopee.com.br/gNreTMp2P",
  },
];

// Elementos do DOM
const navCategorias = document.getElementById('nav-categorias');
const catalogo = document.getElementById('catalogo');

// Cria os botões de categoria
function renderizarCategorias() {
    navCategorias.innerHTML = '';

    categorias.forEach((categoria) => {
        const botao = document.createElement('button');
        botao.className = 'nav-btn' + (categoria === categoriaAtiva ? ' ativo' : '');
        botao.textContent = categoria;
        botao.addEventListener('click', () => {
            categoriaAtiva = categoria;
            renderizarCategorias();
            renderizarProdutos();
        });
        navCategorias.appendChild(botao);
    });
}

// Filtra os produtos de acordo com a categoria ativa
function filtrarProdutos() {
    if (categoriaAtiva === 'Todas') {
        return produtos;
    }
    return produtos.filter((produto) => produto.categoria === categoriaAtiva);
}

// Função que cria os cards de produtos na tela
function renderizarProdutos() {
    catalogo.innerHTML = '';

    const produtosFiltrados = filtrarProdutos();

    produtosFiltrados.forEach((produto) => {
        const card = document.createElement('article');
        card.className = 'card-produto';

        // Monta os badges (Indicado / Desconto)
        let badgesHTML = '';
        if (produto.indicado || produto.desconto) {
            const indicadoHTML = produto.indicado
                ? '<span class="badge badge-indicado">Indicado</span>'
                : '<span></span>';
            const descontoHTML = produto.desconto
                ? `<span class="badge badge-desconto">${produto.desconto}</span>`
                : '<span></span>';
            badgesHTML = `<div class="badges">${indicadoHTML}${descontoHTML}</div>`;
        }

        // Monta estrelas de avaliação, se existirem
        let estrelasHTML = '';
        if (produto.avaliacao) {
            const estrelas = '★'.repeat(Math.floor(produto.avaliacao)) +
                             '☆'.repeat(5 - Math.floor(produto.avaliacao));
            estrelasHTML = `<div style="color:#ffd600;font-size:0.75rem;margin-top:0.4rem;">${estrelas} ${produto.avaliacao}</div>`;
        }

        // Monta texto de vendas, se existir
        let vendasHTML = produto.vendas
            ? `<span class="vendas">${produto.vendas} vendas</span>`
            : '';

        // Monta texto de comissão, se existir
        let comissaoHTML = produto.comissao
            ? `<div class="comissao">${produto.comissao}</div>`
            : '';

        card.innerHTML = `
            ${badgesHTML}
            <div class="img-wrapper">
                <img src="${produto.imagem}" alt="${produto.titulo}" loading="lazy">
            </div>
            <div class="info">
                <h2 class="titulo">${produto.titulo}</h2>
                ${estrelasHTML}
                <div class="linha-preco">
                    <span class="preco">${produto.preco}</span>
                    ${vendasHTML}
                </div>
                ${comissaoHTML}
                <span class="botao">Ver detalhes</span>
            </div>
        `;

        card.addEventListener('click', () => abrirModal(produto));

        catalogo.appendChild(card);
    });
}

// Elementos do modal
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitulo = document.getElementById('modal-titulo');
const modalAvaliacao = document.getElementById('modal-avaliacao');
const modalVendas = document.getElementById('modal-vendas');
const modalPreco = document.getElementById('modal-preco');
const modalVerProduto = document.getElementById('modal-ver-produto');
const modalBotao = document.getElementById('modal-botao');
const modalFechar = document.querySelector('.modal-fechar');
const modalFundo = document.querySelector('.modal-fundo');

// Abre o modal com os dados do produto clicado
function abrirModal(produto) {
    modalImg.src = produto.imagem;
    modalImg.alt = produto.titulo;
    modalTitulo.textContent = produto.titulo;
    modalVerProduto.href = produto.linkShopee;
    modalBotao.href = produto.linkShopee;

    if (produto.avaliacao) {
        const estrelas = '★'.repeat(Math.floor(produto.avaliacao)) +
                         '☆'.repeat(5 - Math.floor(produto.avaliacao));
        modalAvaliacao.textContent = `${estrelas} ${produto.avaliacao}`;
    } else {
        modalAvaliacao.textContent = '';
    }

    modalVendas.textContent = produto.vendas ? `${produto.vendas} vendas` : '';
    modalPreco.textContent = produto.preco;

    modal.classList.add('ativo');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

// Fecha o modal
function fecharModal() {
    modal.classList.remove('ativo');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Eventos para fechar o modal
modalFechar.addEventListener('click', fecharModal);
modalFundo.addEventListener('click', fecharModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('ativo')) {
        fecharModal();
    }
});

// Atualiza o ano no rodapé automaticamente
document.getElementById('ano').textContent = new Date().getFullYear();

// Renderiza categorias e produtos ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderizarCategorias();
    renderizarProdutos();
});
