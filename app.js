// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let Namigos = [];
let numeroMaximo = 0;

function agregarAmigo() {
     let agregar = document.getElementById("amigo").value;
if (agregar == "") {
    alert("No has agregado ningún amigo");
}else {
    Namigos.push(agregar);
    console.log(Namigos); 
    limpiarCaja();
    mostrarAmigos('ul', `${Namigos.map(amigo => `<li>${amigo}</li>`).join('')}`);
}
}

function sortearAmigo() {
    let amigoSorteado = Math.floor(Math.random() * Namigos.length);
    alert("Tu amigo secreto es: " + Namigos[amigoSorteado]);

   Namigos.splice(amigoSorteado, 1); // Elimina al amigo sorteado para que no pueda ser seleccionado nuevamente
    mostrarAmigos('ul', `${Namigos.map(amigo => `<li>${amigo}</li>`).join('')}`);
}

function limpiarCaja() {
    document.querySelector('#amigo').value = '';
}

function mostrarAmigos(elemento, texto) {
    let lista = document.querySelector(elemento);
    lista.innerHTML = texto;
    return;
}

/*
function limpiarLista() {


    for (Namigos = 0; Namigos < array.length; Namigos++) {
        
        
    }
}*/