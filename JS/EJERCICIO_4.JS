let classifier, video
let ultimaEtiqueta = ''

function preload(){
    classifier = ml5.imageClassifier('/model/model.json')
}

function setup(){
    createCanvas(480, 360).parent('canvas-container')
    video = createCapture(VIDEO)
    video.size(480, 360)
    video.hide()

    classifier.ready.then(function(){
        clasificar()
    })
}

function draw(){
    translate(width, 0)
    scale(-1, 1)
    image(video, 0, 0, width, height)
}

function clasificar(){
    classifier.classify(video, gotResult)
}

function gotResult(error, results){
    if(error){ console.error(error); return }

    let etiqueta  = results[0].label
    let confianza = (results[0].confidence * 100).toFixed(1)

    if(confianza >= 50){
        document.getElementById('objeto-nombre').textContent = etiqueta
        document.getElementById('porcentaje-texto').textContent = confianza + '%'
        document.getElementById('progress-bar').style.width = confianza + '%'

        if(etiqueta !== ultimaEtiqueta){
            reproducirVoz(etiqueta)
            ultimaEtiqueta = etiqueta
        }
    } else {
        document.getElementById('objeto-nombre').textContent = 'Detectando...'
        document.getElementById('porcentaje-texto').textContent = '0%'
        document.getElementById('progress-bar').style.width = '0%'
        ultimaEtiqueta = ''
    }

    clasificar()
}

function reproducirVoz(texto){
    if(!window.speechSynthesis.speaking){
        let msg = new SpeechSynthesisUtterance(texto)
        msg.lang = 'es-ES'
        window.speechSynthesis.speak(msg)
    }
}