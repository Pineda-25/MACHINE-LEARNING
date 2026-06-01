let detector, video, rostros = []
let tiempoInicio = 0, alarmaActiva = false, tiempoUltimoSonido = 0

function preload(){
    detector = ml5.faceMesh()
}

function setup(){
    let canvas = createCanvas(640, 480)
    canvas.parent('canvas-container')
    video = createCapture(VIDEO)
    video.size(640, 480)
    video.hide()
    detector.detectStart(video, obtenerResultado)
}

function obtenerResultado(resultado){
    rostros = resultado
}

function draw(){
    image(video, 0, 0, 640, 480)

    let tieneRostro = rostros.length > 0

    if(tieneRostro && !tiempoInicio){
        tiempoInicio = millis()
    }
    if(!tieneRostro){
        tiempoInicio = 0
        alarmaActiva = false
    }

    let segundosTranscurridos = tiempoInicio ? (millis() - tiempoInicio) / 1000 : 0

    if(segundosTranscurridos >= 5 && !alarmaActiva){
        alarmaActiva = true
    }

    if(alarmaActiva && tieneRostro){
        fill(200, 50, 50, 180)
        noStroke()
        rect(0, 0, 640, 40)
        fill(255)
        textAlign(CENTER, CENTER)
        textSize(18)
        text('¡ALERTA!', 320, 20)
        
        if(millis() - tiempoUltimoSonido > 300){
            reproducirAlarma()
            tiempoUltimoSonido = millis()
        }
    }
}

function reproducirAlarma(){
    let contexto = new (window.AudioContext || window.webkitAudioContext)()
    let oscilador = contexto.createOscillator()
    let ganancia = contexto.createGain()
    
    oscilador.connect(ganancia)
    ganancia.connect(contexto.destination)
    
    oscilador.frequency.setValueAtTime(1000, contexto.currentTime)
    oscilador.frequency.setValueAtTime(500, contexto.currentTime + 0.1)
    ganancia.gain.setValueAtTime(0.3, contexto.currentTime)
    ganancia.gain.setValueAtTime(0, contexto.currentTime + 0.3)
    
    oscilador.start(contexto.currentTime)
    oscilador.stop(contexto.currentTime + 0.3)
}