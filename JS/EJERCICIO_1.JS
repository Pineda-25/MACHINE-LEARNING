let classifier
let img
let resultado = ''
let confianza = 0
let imagenes = ['avion.jpg', 'balon.jpg', 'carro.jpg', 'casa.jpg', 'celular.jpg', 'impresora.jpg', 'mesa.jpg', 'perro.jpg']
let etiquetas = ['Avión', 'Balón', 'Carro', 'Casa', 'Celular', 'Impresora', 'Mesa', 'Perro']

function preload(){
    classifier = ml5.imageClassifier('MobileNet')
}

function setup(){
    let canvas = createCanvas(480, 370)
    canvas.parent('canvas-container')
    crearMiniaturas()
}

function draw(){
    if(!img) {
        background(255)
        return
    }
    
    image(img, 0, 0, width, height)
    if(confianza < 50){
        fill(0, 0, 0, 150)
        noStroke()
        rect(0, 0, width, height)
        fill(255,0,0)
        textSize(160)
        textAlign(CENTER, CENTER)
        text('?', width/2, height/2)
    }
    fill(0, 0, 0, 140)
    noStroke()
    rect(0, height - 40, width, 40)
    fill(255)
    textSize(16)
    textAlign(CENTER, CENTER)
    text(resultado, width/2, height - 20)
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
        
        div.appendChild(imagen)
        div.appendChild(document.createElement('p')).textContent = etiquetas[i]
        div.onclick = () => cargarImagen(i)
        galeria.appendChild(div)
    }
}

function cargarImagen(idx){
    seleccionarMiniatura(idx)
    resultado = ''
    confianza = 0
    img = loadImage('../IMAGE/' + imagenes[idx], () => classifier.classify(img, gotResult))
}

function seleccionarMiniatura(idx){
    document.querySelectorAll('.miniatura').forEach(m => m.classList.remove('activa'))
    document.getElementById('mini-' + idx).classList.add('activa')
}

function gotResult(results){
    confianza = results[0].confidence * 100
    resultado = confianza >= 50 
        ? results[0].label + '  —  ' + confianza.toFixed(1) + '%'
        : 'No se puede precisar que es  —  ' + confianza.toFixed(1) + '%'
}
