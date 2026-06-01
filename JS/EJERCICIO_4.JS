let classifier, video;

function preload() {
    classifier = ml5.imageClassifier('../Model/model.json', '../Model/metadata.json');
}

function setup() {
    let canvas = createCanvas(480, 360);
    canvas.parent('canvas-container');
    video = createCapture(VIDEO);
    video.size(480, 360);
    video.hide();
    classifier.classifyStart(video, gotResult);
}

function draw() {
    image(video, 0, 0, width, height);
}

function gotResult(results) {
    let etiqueta = results[0].label;
    let confianza = (results[0].confidence * 100).toFixed(1);

    if (confianza >= 50) {
        document.getElementById('objeto-nombre').textContent = etiqueta;
        document.getElementById('porcentaje-texto').textContent = confianza + '%';
        document.getElementById('progress-bar').style.width = confianza + '%';
    } else {
        document.getElementById('objeto-nombre').textContent = 'Detectando...';
        document.getElementById('porcentaje-texto').textContent = '0%';
        document.getElementById('progress-bar').style.width = '0%';
    }
}