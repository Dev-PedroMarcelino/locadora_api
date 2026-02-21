const input = document.getElementById("filmeInput")
const botao = document.getElementById("btnBuscar")
const lista = document.getElementById("listaFilmes")
const errodiv = document.getElementById("erro")

function buscarfilme(){
    const buscaDoUsuario = input.value

    if (!buscaDoUsuario) {
        alert("Digite o nome de um filme!");  // da um alerta caso o usuario clique no botão sem ter nada no input
        return;
    }

const url = `https://api.tvmaze.com/search/shows?q=${buscaDoUsuario}`;
console.log("buscando por:", buscaDoUsuario)

    fetch(url)

   .then(res => {
    if (!res.ok) throw new Error ("Erro de rede")   //força um erro caso a requisição não seja atendida e envia pro catch automaticamente
        return (res.json())
   })
   
    .then(data => {
        
        console.log("lista de filmes recebidos: ", data)    //mostra os dados recebidos no console

        lista.innerHTML = ""    //limpa a lista antes de uma nova requisição, apaga os dados recebidos

        data.forEach(item => {
            const filme = item.show; // Facilitando o acesso aos dados

            // cria a "moldura" do card (uma div)
            const card = document.createElement("div");
            card.classList.add("movie-card"); // Adicionamos uma classe para o CSS

            //cria o elemento da Imagem
            const imagem = document.createElement("img");

            // caso algum filme ou serie não tenha capa:
            // Usamos o "Operador Ternário" para colocar uma imagem padrão se estiver vazio.
            
            imagem.src = filme.image ? filme.image.medium : "https://via.placeholder.com/210x295?text=Sem+Capa";
            imagem.alt = filme.name;

            //cria o titulo que veio da api
            const titulo = document.createElement("h3");
            titulo.innerText = filme.name;

            //coloca a imagem e o titulo dentro do card
            card.appendChild(imagem);
            card.appendChild(titulo);

            //coloca o card na lista do html
            lista.appendChild(card);
        });

    })
    
.catch(err => console.log("aviso! erro: ", err)) // mostra o erro no console
}

botao.addEventListener("click", buscarfilme) // adiciona o evento no botão