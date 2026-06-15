
let carrinho = JSON.parse(localStorage.getItem('carrinhoZDS')) || [];
let total = 0;


const marquee = document.getElementById("role");


atualizarCarrinho();



function adicionarCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho(); 
}

function atualizarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    lista.innerHTML = "";
    total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        lista.innerHTML += `
            <li>
                ${item.nome} - R$ ${item.preco}
                <button class="remover" onclick="removerItem(${index})">X</button>
            </li>
        `;
    });

    document.getElementById("total").innerText = total;

    
    localStorage.setItem('carrinhoZDS', JSON.stringify(carrinho));
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Carrinho vazio!");
        return;
    }

    let confirmar = confirm(`Total da compra: R$ ${total}\nDeseja finalizar?`);

    if (confirmar) {
        alert("✅ Compra realizada!");
        carrinho = []; 
        localStorage.removeItem('carrinhoZDS'); 
        atualizarCarrinho(); 
    } else {
        alert("❌ Compra cancelada!");
    }
}


function mostrarContato() {
    alert("Entre em contato conosco:\n\nEmail: senaipietrozds@gmail.com\nWhatsApp: (16) 99620-1399");
}

let posicao = 0;
function animar() {
    if (!marquee) return; 
    posicao--;
    marquee.style.transform = `translateX(${posicao}px)`;
    if (posicao < -1000) {
        posicao = 0;
    }
    requestAnimationFrame(animar);
}
animar();