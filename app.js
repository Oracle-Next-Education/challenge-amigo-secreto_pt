//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o pr
let amigos = [];

function adicionarAmigo() {

    let nomeAmigoInput = document.querySelector('input');

    if (nomeAmigoInput.value === "") {
        alert("Por favor, insira um nome.");
        console.log("Por favor, insira um nome.");
        return;
    }


    if (amigos.includes(nomeAmigoInput.value)) {
        console.log('O amigo já existe na lista');

        let confirmaAdicao = confirm(`O amigo ${nomeAmigoInput.value} já está na lista.\nTem certeza que quer adicionar?`);

        if (!confirmaAdicao) return;
    }

    amigos.push(nomeAmigoInput.value);
    nomeAmigoInput.value = '';

    console.log(amigos);
    atualizarListaDeAmigos();
}


function atualizarListaDeAmigos() {

    let listaDeAmigos = document.getElementById('listaAmigos');

    listaDeAmigos.innerHTML = '';

    amigos.forEach((amigo) => {
    
        let liAmigo = document.createElement('li');
        liAmigo.innerText = amigo;
        listaDeAmigos.appendChild(liAmigo);
        
    });

}


function sortearAmigo() {

    if (amigos.length === 0) {
        alert('Não é possivel realizar o sorteio, pois sua lista de amigos está vazia.');
        console.log('a lista de amigos está vazia');
        return;
    }

    let indexAleatorio = Math.floor((Math.random() * amigos.length));

    let amigoSorteado = amigos[indexAleatorio];
    
    document.getElementById('resultado').innerHTML = amigoSorteado;

    console.log(`o amigo sorteado foi ${amigoSorteado} do index ${indexAleatorio}`);


}



