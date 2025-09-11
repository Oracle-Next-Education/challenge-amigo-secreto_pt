let friends = []

function adicionarAmigo(){
    let friend = document.getElementById('amigo')
    if(!friend.value){
        return alert("Por Favor, insira um nome!")
    }

    friends.push(friend.value)

    friend.value = ''
}

adicionarAmigo()