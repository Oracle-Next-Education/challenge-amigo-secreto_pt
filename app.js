//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o pr
let amigos = [];

function adicionarAmigo() {

    let nomeAmigoInput = document.querySelector('input');

    if (nomeAmigoInput.value === "") {
        alert("Por favor, insira um nome.");
        console.log("Por favor, insira um nome.");
        return;
    } 

    amigos.push(nomeAmigoInput.value);
    nomeAmigoInput.value = '';

    console.log(amigos);

}




