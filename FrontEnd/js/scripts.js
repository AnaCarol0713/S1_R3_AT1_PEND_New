const API_PRODUTOS = "http://localhost:3000/produtos";
const API_CATEGORIAS = "http://localhost:3000/categorias";

const form = document.getElementById("formProduto");
const lista = document.querySelector("#listaProdutos");
const btnCancelar = document.getElementById("btnCancelar");
let editado 

async function carregarProdutos() {
    const response = await fetch(API_PRODUTOS);
    const produtos = await response.json();

    lista.innerHTML = "";
    console.log(produtos)

    produtos.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
        <h3>${produto.nome}</h3>
        <p>${produto.descricao || "Sem descrição"}</p>
        <p>${produto.marca || "-"}</p>
        <p>${produto.modelo || "-"}</p>
        <p>${produto.quantidade_estoque}</p>
        <p>${produto.preco}</p>
        <div class="actions">
            <button class ="btn edit">Editar</button>
            <button class ="btn delete">Excluir</button>
        </div>
        `;

        card.querySelector(".edit").addEventListener("click", () => {
            editarProduto(produto.id)
        })

         card.querySelector(".delete").addEventListener("click", () => {
            deleteProduto(produto.id)
        })


        lista.appendChild(card)
    })
}
async function carregarCategorias() {
     const response = await fetch(API_CATEGORIAS);
    const categorias = await response.json();

    const select = document.getElementById("categoria");
    select.innerHTML = `<option value ="">Selecione uma categoria</option>`;

    categorias.forEach((categoria) => {
        const option = document.createElement("option");
        option.value = categoria.id;
        option. textContent = categoria.nome;

        select.appendChild(option)

    })

    console.log(categorias)
}
async function  editarProduto(id) {
    const response = await fetch(API_PRODUTOS);
    const produtos = await response.json();

    const produto = produtos.find((p) => {
        return p.id === id;
        
    })
    console.log(produto)

    document.getElementById("nome").value = produto.nome
    document.getElementById("descricao").value = produto.descricao 
    document.getElementById("preco").value =  produto.preco
    document.getElementById("quantidade").value = produto.quantidade_estoque
    document.getElementById("marca").value = produto.marca
    document.getElementById("modelo").value = produto.modelo
    document.getElementById("garantia").value = produto.garantia_meses
    document.getElementById("categoria").value = produto.categoria_id

    editado = id

    // AJUDA DO MATHEUS(PROFESSOR) E DA LUIZA
}

    

async function deleteProduto(id) {
     if (!confirm("Tem certeza que deseja excluir?")) return;

    try {
    const response = await fetch(`http://localhost:3000/produtos/${id}`,{
        method: "DELETE"
    }) 
    } catch (error) {
    console.log("Produto não deletado")

    // Ajuda do Lucas
  }
  carregarProdutos();
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const produto ={
        nome: document.getElementById("nome").value,
        descricao: document.getElementById("descricao").value  ,
        preco: Number(document.getElementById("preco").value) ,
        quantidade_estoque: Number(document.getElementById("quantidade").value),
        status: 1,
        destaque: 0,
        marca:  document.getElementById("marca").value ,
        modelo: document.getElementById("modelo").value,
        garantia_meses: Number(document.getElementById("garantia").value) ,
        categoria_id: Number (document.getElementById("categoria").value)
    }
    console.log(produto);


    if(editado) {
        await fetch(`${API_PRODUTOS}/${editado}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body:JSON.stringify(produto)
    })
    carregarProdutos();
    }else {
          await fetch(API_PRODUTOS, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body:JSON.stringify(produto)
    })
    }

    
    form.reset();
    carregarProdutos();
})
carregarProdutos();
carregarCategorias();
