// EJERCICIO 1 - Deteccion de Imagenes con MobileNet

let classifier
let img

let imagenes = ['avion.jpg', 'balon.jpg', 'carro.jpg', 'mesa.jpg', 'perro.jpg']
let etiquetas = [' ', ' ', ' ', ' ', ' ']

function preload(){
    classifier = ml5.imageClassifier('MobileNet')
    img = loadImage('../IMAGE/avion.jpg')
}

function setup(){
    let canvas = createCanvas(480, 370)
    canvas.parent('canvas-container')

    document.getElementById('estado-carga').style.display = 'none'

    crearMiniaturas()
    classifier.classify(img, gotResult)
    seleccionarMiniatura(0)
}

function draw(){
    background(30)
    if(img){
        image(img, 0, 0, width, height)
    }
}

function crearMiniaturas(){
    let galeria = document.getElementById('galeria')
    for(let i = 0; i < imagenes.length; i++){
        let div = document.createElement('div')
        div.className = 'miniatura'
        div.id = 'mini-' + i

        let imagen = document.createElement('img')
        imagen.src = '../IMAGE/' + imagenes[i]
        imagen.alt = etiquetas[i]

        let texto = document.createElement('p')
        texto.innerText = etiquetas[i]

        div.appendChild(imagen)
        div.appendChild(texto)
        div.onclick = function(){ cargarImagen(i) }
        galeria.appendChild(div)
    }
}

function cargarImagen(idx){
    seleccionarMiniatura(idx)
    mostrarInterrogacion(false)
    document.getElementById('resultado').innerHTML = 'Analizando...'

    img = loadImage('../IMAGE/' + imagenes[idx], function(){
        classifier.classify(img, gotResult)
    })
}

function seleccionarMiniatura(idx){
    let todas = document.querySelectorAll('.miniatura')
    for(let i = 0; i < todas.length; i++){
        todas[i].classList.remove('activa')
    }
    document.getElementById('mini-' + idx).classList.add('activa')
}

function mostrarInterrogacion(visible){
    let overlay = document.getElementById('overlay-interrogacion')
    if(visible){
        overlay.style.display = 'flex'
    } else {
        overlay.style.display = 'none'
    }
}

function gotResult(results){
    let label      = results[0].label
    let confidence = (results[0].confidence * 100).toFixed(1)

    let resultado = document.getElementById('resultado')

    if(confidence >= 50){
        mostrarInterrogacion(false)
        resultado.innerHTML = '<strong>' + label + '</strong><br>Confianza: ' + confidence + '%'
    } else {
        mostrarInterrogacion(true)
        resultado.innerHTML = 'No se puede precisar que es<br>Confianza: ' + confidence + '%'
    }
}
