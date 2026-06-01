let video;
let detector;
let detections = [];
let personaDetectada = false;
let tiempoInicio = 0;
let ultimaVoz = 0;

function preload(){
  detector = ml5.objectDetection("cocossd");
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();
  detector.detectStart(video, gotDetections);
}

function reproducirVoz(texto) {
  const message = new SpeechSynthesisUtterance(texto);
  message.lang = "es-ES";
  message.rate = 1;
  window.speechSynthesis.speak(message);
}

function gotDetections(results) {
  detections = results;
  let hayPersona = detections.some(d => d.label === "person");
  
  if (hayPersona) {
    if (!personaDetectada) {
      personaDetectada = true;
      tiempoInicio = millis();
      ultimaVoz = 0;
    }
  } else {
    personaDetectada = false;
  }
}

function draw() {
  image(video, 0, 0);

  for (let i = 0; i < detections.length; i++) {
    let detection = detections[i];
    if (detection.label === "person") {
      stroke(255, 0, 0);
      strokeWeight(4);
      noFill();
      rect(detection.x, detection.y, detection.width, detection.height);
      
      noStroke();
      fill(255, 0, 0);
      textSize(20);
      text("PERSONA", detection.x + 10, detection.y + 24);
    }
  }
  
  if (personaDetectada) {
    let segundos = Math.floor((millis() - tiempoInicio) / 1000);
    
    if (segundos >= 5) {
      fill(255, 0, 0, 120);
      rect(0, 0, width, height);
      
      fill(255);
      textSize(64);
      textAlign(CENTER, CENTER);
      text("¡ALERTA!", width / 2, height / 2);
      
      let tiempoActual = millis();
      if (tiempoActual - ultimaVoz > 1000) {
        reproducirVoz("Alerta");
        ultimaVoz = tiempoActual;
      }
    }
  }
}