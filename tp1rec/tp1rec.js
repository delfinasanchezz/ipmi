//tpfinalparte1 - comision 4 - profesor: Leo Garay
// Alumnas: Delfina Sánchez y Abril Torres
let miFuente;
let miFuente2;
let pantalla = -1;
let frames1 = [];
let frames2 = [];
let offsets = [0, 0, 0];
let imagenes = [];

let btn_si    = { x: 250, y: 300, w: 100, h: 50, label: "si" };
let btn_no    = { x: 450, y: 300, w: 100, h: 50, label: "no" };
let btn_auto   = { x: 200, y: 150, w: 400, h: 250 };
let btn_aceptar = { x: 326, y:265, w:135, h:50, label: "aceptar"};
let btn_cheto  = { x: 211,   y: 238,   w: 56 ,   h: 80  };
let btn_feo  = { x: 586 ,   y: 248,   w: 60 ,   h: 80  };
let btn_jugar  = { x: 300, y: 330, w: 200, h: 60, label: "jugar" };
let btn_fentanilo = { x: 350 , y: 117, w: 70, h:150};
let btn_puerta_secreta = {x: 598 , y: 149, w:60, h: 80};
let btn_reiniciar = { x: 300, y: 233, w: 280, h: 60, label: "reiniciar" };
  
function preload() {
  miFuente = loadFont("data/FLATS.ttf");
  miFuente2 = loadFont("data/FrescoStamp.ttf");
  imagenes[0]  = loadImage("ypf.jpg");
  imagenes[1]  = loadImage("macriauto.jpg");
  imagenes[2]  = loadImage("macri_medialunas.jpg");
  imagenes[3]  = loadImage("robar.jpg");
  imagenes[4]  = loadImage("decision.jpg");
  imagenes[5]  = loadImage("macritriste.jpg");
  imagenes[6] = loadImage("macrivuelve.jpg");
  imagenes[7]  = loadImage("graciaspibe.jpg");
  imagenes[8] = loadImage("miami.jpeg");
  imagenes[9]  = loadImage("facebook.jpg");
  imagenes[10] = loadImage("boliche.jpg");
  imagenes[11] = loadImage("bolichecheto.jpg");
  imagenes[12] = loadImage("bolichefeo.jpg");
  imagenes[13] = loadImage("bolichericardo.jpg");
  imagenes[14] = loadImage("bolichefentanilo.jpg");
  imagenes[15] = loadImage("fentanilo.jpg");
  imagenes[16] = loadImage("poleposition.jpeg");
  imagenes[17] = loadImage("ganaste.jpeg");
  imagenes[18] = loadImage("perdiste.jpg");
  frames1[0] = loadImage("Personaje1.png");
  frames2[0] = loadImage("Personaje2.png");
  imagenes[19] = loadImage("poleposition2.jpeg");
   imagenes[20] = loadImage("poleposition3.jpeg");
   imagenes[21] = loadImage("carrera.jpeg");
  imagenes[22] = loadImage("carrera2.jpeg");
   imagenes[23] = loadImage("carrera3.jpeg");
   imagenes[24] = loadImage("ganastetrampa.jpeg");
}

function setup() {
  createCanvas(800, 450);
}

function draw() {
  if (pantalla == -1) {
    dibujarInicio();
  } else {
    mostrarFondo(pantalla);
    mostrarPantalla(pantalla);
  }

  if (pantalla == 4 && (dentroDe(btn_si) || dentroDe(btn_no))) {
    cursor(HAND);
  } else if (pantalla == 3 && dentroDe(btn_auto)) {
    cursor(HAND);
  } else if (pantalla == 9 && dentroDe(btn_aceptar)) {
    cursor(HAND);
  } else if (pantalla == -1 && dentroDe(btn_jugar)) {
    cursor(HAND);
  } else if (pantalla == 10 && (dentroDe(btn_feo) || dentroDe(btn_cheto))) {
    cursor(HAND);
  } else if (pantalla == 15 && dentroDe(btn_fentanilo) || dentroDe(btn_puerta_secreta)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function dibujarInicio() {
  background(20, 80, 40);
  image(frames1[0], 0, 220, 280, 230);
  image(frames2[0], 520, 220, 280, 230);
  fill(255, 220, 50);
   textFont(miFuente);
  textSize(46);
  textAlign(CENTER, CENTER);
  text("MACRI SIMULATOR", 400, 100);
  fill(200);
    textFont(miFuente2);
  textSize(35);
  text("La historia de un hombre y su auto", 400, 170);
  dibujarBoton(btn_jugar);
  textAlign(LEFT, BASELINE);
}

function dibujarBoton(btn) {
  let hover = dentroDe(btn);
  strokeWeight(2);
  stroke(180);
  if (hover) {
    fill(255);
  } else {
    fill(220);
  }
  rect(btn.x, btn.y, btn.w, btn.h, 8);

  noStroke();
  if (hover) {
    fill(0);
  } else {
    fill(40);
  }
  textFont(miFuente);          
  textSize(40);
  textAlign(CENTER, CENTER);
  text(btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2);
  textAlign(LEFT, BASELINE);
}
