
// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Placa de Video RTX 5060",
        descricao: "GIGABYTE, chip GB206 (5 nm), com 3.840 núcleos CUDA | Memória de vídeo: 8 GB GDDR7, barramento de 128 bits e largura de banda de 448 GB/s | Interface: PCI Express 5.0 x8 (compatível com slots PCIe x16) | Consumo (TDP): cerca de 145 W, com recomendação de fonte a partir de 450 W (variando conforme o modelo e o restante do PC).",
        preco: 2199,
        imagem: "https://images.tcdn.com.br/img/img_prod/1040701/placa_de_video_geforce_rtx_5060_8gb_gigabyte_gv_n5060wf2_8gd_6823_1_4ba75efc8da20514deb001253b6a2a8a.png",
    },
    {
        id: 2,
        nome: "Processador Ryzen 5 5500X3D",
        descricao: "AMD Zen 3 (Vermeer, TSMC 7 nm), soquete AM4, com 6 núcleos e 12 threads | Frequência e Cache: clock base de 3,0 GHz (boost até 4,0 GHz) e 96 MB de cache L3 com tecnologia 3D V-Cache | Memória e Interface: suporte a DDR4 até 3200 MT/s (dual-channel) e PCI Express 4.0 | Consumo e Vídeo: TDP de 105 W, sem vídeo integrado (requer placa de vídeo dedicada)",
        preco: 999,
        imagem: "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/ryzen-5-5500x3d/3398650-ryzen-5-5500x3d.jpg",
    },
    {
        id: 3,
        nome: "Placa Mãe b550m X",
        descricao: "Gigabyte B550M X AORUS ELITE WIFI7, formato Micro-ATX, soquete AMD AM4 (suporte a Ryzen séries 5000, 4000 e 3000) com chipset AMD B550 e VRM digital 8+2 fases (DrMOS 60A) | Memória: 4 slots DIMM DDR4 (dual-channel) até 128 GB com suporte a XMP | Expansão e Armazenamento: 1 slot PCIe 4.0 x16, 1 slot PCIe 3.0 x4, 2 slots M.2 (1x PCIe 4.0 e 1x PCIe 3.0) e 4 portas SATA 6 Gb/s | Conectividade e Áudio: Wi-Fi 7, Bluetooth 5.4, rede LAN 2.5GbE, USB 3.2 Gen 1 Type-C, HDMI 2.1, DisplayPort 1.4 e áudio HD Realtek ALC1220.",
        preco: 799,
        imagem: "https://www.adrenaline.com.br/wp-content/uploads/2026/07/am4-se-recusa-a-morrer-gigabyte-anuncia-novas-placas-mae-b550-em-2026-1.jpg",
    },
    {
        id: 4,
        nome: "Placa de video RX 9060 XT",
        descricao: "ASUS Dual AMD Radeon RX 9060 XT, arquitetura RDNA 4 (Navi 44 XT, 4 nm), 2.048 Stream Processors e boost clock de até 3.250 MHz | Memória de vídeo: 16 GB GDDR6, barramento de 128 bits, 20 Gbps e 32 MB de Infinity Cache | Interface e Saídas: PCIe 5.0 x16, 1x HDMI 2.1b e 2x DisplayPort 2.1a | Consumo e Refrigeração: TDP de 160 W (fonte recomendada de 550 W, 1x 8 pinos) e design compacto dual-fan (2,5 slots).",
        preco: 2099,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4NkeVygzXqkMST3mJa6mMuK0Nrw-qi-dL-41jvRfiOp2w8r0LLrmKKyKQ&s=10",
    },
    {
        id: 5,
        nome: "SSD 1TB",
        descricao: "SSD KINGSTON NV3, 1TB, M.2 NVME, 2280, PCI-E 4.0, leitura 6000MBS e gravação 4000MBS",
        preco: 499,
        imagem: "https://img.terabyteshop.com.br/archive/2996846887/html%202.jpg",
    },
    {
        id: 6,
        nome: "Fonte de alimentação 750W",
        descricao: "Corsair TX750 (750 W), formato ATX, certificação 80 PLUS Bronze (até 85% de eficiência) e PFC Ativo (bivolt automático) | Refrigeração e Construção: ventoinha de 140 mm com rolamento duplo e capacitores japoneses | Conectores: cabos fixos (não modular) revestidos com 1x ATX 24 pinos, 1x EPS 8 pinos (4+4), 4x PCIe 8 pinos (6+2) e 8x SATA | Segurança: linha única +12V (60A) com proteções OVP, UVP, OPP e SCP.",
        preco: 699,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrkswxH1AOeFVDru8iAdyuAtQIt5fZevWDafh7eUxAJ-2ckf-tuIghlA7v&s=10",
    },
    {
        id: 7,
        nome: "Memoria RAM 16GB ",
        descricao: "Memória RAM Corsair Vengeance RGB RS DDR4 de 16 GB (módulo UDIMM, 288 pinos) | Frequência e Desempenho: 3200 MHz (PC4-25600), latência CL16 (16-20-20-38), tensão de 1,35V e suporte a Intel XMP 2.0 (compatível com sistemas AMD Ryzen e Intel) | Construção e Iluminação: dissipador de calor em alumínio anodizado preto e barra de luz panorâmica com 6 LEDs RGB endereçáveis individualmente controlados pelo software Corsair iCUE.",
        preco: 559,
        imagem: "https://http2.mlstatic.com/D_Q_NP_2X_787052-MLA99380048730_112025-T.webp",
    },
    {
        id: 8,
        nome: "Gabinete Gamer Aquario",
        descricao: "Gabinete Gamer Aquário Corsair AIR 5400 (Mid-Tower de câmara tripla, Branco), suporte a placas-mãe Mini-ITX até E-ATX (incluindo conectores reversos), GPU de até 360 mm e fonte ATX de até 200 mm | Refrigeração e Fluxo de Ar: arquitetura de 3 câmaras com 3 fans reversas de 120 mm inclusas e suporte para até 10 fans ou radiadores de até 360 mm | Construção e Conectividade: painéis duplos de vidro temperado curvo com abertura articulada (estilo aquário panorâmico), suporte anti-sag para GPU e painel frontal com 3x USB Type-C e áudio combo.",
        preco: 399,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaK9cUamh_hoQfqCaq3rX2OVCK-mFSAy3oQOZkc5pxNZYSScu__BkVw3q1&s=10",
    },
];

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-img");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover = document.getElementById("btn-remover");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-produto h-100" onclick="abrirModal(${produto.id})">
                

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.nome}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-body-secondary small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-body-secondary mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-body-secondary small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// FINALIZAR PEDIDO
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
});

// SALVAR CARRINHO NO BANCO (SQLite)
async function salvarCarrinho() {
    try {
        await fetch("/api/carrinho", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(carrinho)
        });
    } catch (erro) {
        console.error("Erro ao salvar o carrinho: ", erro);
    }
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho");
        carrinho = await resposta.json();
        avisoStorage.textContent = "Carrinho salvo no SQLite (pc-express.db)";
    } catch (erro) {
        console.error("Erro ao carregar o carrinho: ", erro);
        carrinho = [];
    }
}

carregarCarrinho().then(renderizarCarrinho);
renderizarProdutos();
renderizarCarrinho();