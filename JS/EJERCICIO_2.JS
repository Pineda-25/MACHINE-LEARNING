let handPose
let video
let hands = []

function preload(){
    handPose = ml5.handPose()
}

function setup(){
    let canvas = createCanvas(640, 480)
    canvas.parent('canvas-container')

    video = createCapture(VIDEO)
    video.size(640, 480)
    video.hide()

    handPose.detectStart(video, gotHands)

    document.getElementById('estado-carga').style.display = 'none'
}

function draw(){
    image(video, 0, 0, width, height)

    for(let i = 0; i < hands.length; i++){
        let indice = hands[i].index_finger_tip
        fill(255, 0, 0)
        noStroke()
        circle(indice.x, indice.y, 16)
    }

    if(hands.length >= 2){
        let indice1 = hands[0].index_finger_tip
        let indice2 = hands[1].index_finger_tip

        stroke(0, 255, 255)
        strokeWeight(4)
        line(indice1.x, indice1.y, indice2.x, indice2.y)
    }

    document.getElementById('resultado').innerText = 'Manos detectadas: ' + hands.length
}

function gotHands(result){
    hands = result
}
