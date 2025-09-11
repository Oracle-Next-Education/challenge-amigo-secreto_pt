let amigos = []

function adicionarAmigo(){
    let amigo = document.getElementById('amigo')
    if(!amigo.value){
        return alert("Por Favor, insira um nome!")
    }

    amigos.push(amigo.value)

    amigo.value = ''
    mostrarLista()
    
}


function mostrarLista(){
    let amigodaLista = document.getElementById('listaAmigos')

    amigodaLista.innerHTML = ''

    amigos.forEach((amigo) => {
        let mostrarAmigo = document.createElement('li')
        mostrarAmigo.textContent = amigo
        amigodaLista.appendChild(mostrarAmigo)
    })
}

function sortearAmigo(){

    if(amigos.length === 0){
        return alert("A lista está vazia!")
    }

    let sorteio = Math.floor(Math.random() * amigos.length)
    let amigoSorteado = amigos[sorteio]

    document.getElementById('resultado').innerHTML = `<li>${amigoSorteado}</li>`
    
}