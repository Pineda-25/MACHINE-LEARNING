let faceMesh
let video
let faces = []
let options = {
    maxFaces: 1,
    refineLandmarks: false
}

function preload(){
    faceMesh = ml5.faceMesh(options)
}

function setup(){
    let canvas = createCanvas(640, 480)
    canvas.parent('canvas-container')

    video = createCapture(VIDEO)
    video.size(640, 480)
    video.hide()

    faceMesh.detectStart(video, gotFaces)

    document.getElementById('estado-carga').style.display = 'none'
}

function draw(){
    image(video, 0, 0, width, height)

    let parte     = document.getElementById('parte').value
    let colorHex  = document.getElementById('color-puntos').value
    let r = parseInt(colorHex.slice(1, 3), 16)
    let g = parseInt(colorHex.slice(3, 5), 16)
    let b = parseInt(colorHex.slice(5, 7), 16)

    if(faces.length > 0){
        let face = faces[0]

        if(parte == 'todos'){
            for(let j = 0; j < face.keypoints.length; j++){
                let kp = face.keypoints[j]
                fill(r, g, b)
                noStroke()
                circle(kp.x, kp.y, 4)
            }
            document.getElementById('resultado').innerText = 'Rostro detectado — ' + face.keypoints.length + ' puntos'
        } else {
            let seccion = face[parte]
            if(seccion && seccion.keypoints){
                for(let j = 0; j < seccion.keypoints.length; j++){
                    let kp = seccion.keypoints[j]
                    fill(r, g, b)
                    noStroke()
                    circle(kp.x, kp.y, 6)
                }
                document.getElementById('resultado').innerText = 'Mostrando: ' + parte + ' — ' + seccion.keypoints.length + ' puntos'
            }
        }
    } else {
        document.getElementById('resultado').innerText = 'No se detecta ningun rostro'
    }
}

function gotFaces(result){
    faces = result
}
