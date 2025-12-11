const precos = {
    camisa:    { lavar: 5,  secar: 2,  passar: 3,  pacote: 9  },
    calca:     { lavar: 6,  secar: 2.5, passar: 3.5, pacote: 11 },
    toalha:    { lavar: 4,  secar: 1.5, passar: 0,  pacote: 5  },
    delicada:  { lavar: 8,  secar: 3,  passar: 4,  pacote: 13.5 }
};


let pecas = [];


function adicionarPeca() {
    const tipo = document.getElementById("tipoPeca").value;
    const servico = document.getElementById("servico").value;

    pecas.push({ tipo, servico });
    atualizarLista();
}


function atualizarLista() {
    const lista = document.getElementById("listaPecas");
    lista.innerHTML = "";

    pecas.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `${p.tipo.toUpperCase()} - ${p.servico.toUpperCase()}`;
        lista.appendChild(li);
    });
}

function aplicarDesconto(total) {
    if (pecas.length >= 5) {
        return total * 0.9; // 10% de desconto
    }
    return total;
}


function calcularTotal() {
    let total = 0;

    pecas.forEach(p => {
        total += precos[p.tipo][p.servico];
    });

   
    total = aplicarDesconto(total);

    document.getElementById("valorTotal").innerText =
        "R$ " + total.toFixed(2);
}
