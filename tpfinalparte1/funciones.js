// historia

function procesarClick() {
  if (pantalla == -1) {
    if (dentroDe(boton_jugar)) {
      pantalla = 0;
    }
  } else if (siguiente[pantalla] != -1) {
    pantalla = siguiente[pantalla];
  } else if (pantalla == 3) {
    if (dentroDe(boton_auto)) pantalla = 4;
  } else if (pantalla == 4) {
    if (dentroDe(boton_si)) pantalla = 5;
    else if (dentroDe(boton_no)) pantalla = 7;
  } else if (pantalla == 9) {
    if (dentroDe(boton_aceptar)) pantalla = 10;
  } else if (pantalla == 10) {
    if (dentroDe(boton_cheto)) pantalla = 11;
    else if (dentroDe(boton_feo)) pantalla = 12;
  } else if (pantalla == 15) {
    if (dentroDe(boton_fentanilo)) pantalla = 19;
    else if (dentroDe(boton_puerta_secreta)) pantalla = 20;
  } else if (esFinal(pantalla)) {
    if (dentroDe(boton_creditos)) irACreditos();
  } else if (pantalla == 25) {
    if (dentroDe(boton_reiniciar)) reiniciar();
  }
}

// los 3 finales
function esFinal(p) {
  return p == 17 || p == 18 || p == 24;
}

function irACreditos() {
  pantalla = 25;
  inicioCreditos = millis();
}

// vuelve a la pantalla de inicio
function reiniciar() {
  pantalla = -1;
}

function mostrarPantalla(p) {
  // zona clickeable
  if (p == 3) {
    dibujarZona(boton_auto);
  } else if (p == 10) {
    dibujarZona(boton_cheto);
    dibujarZona(boton_feo);
  } else if (p == 15) {
    dibujarZona(boton_fentanilo);
    dibujarZona(boton_puerta_secreta);
  }

  mostrarTexto(textos[p]);

  if (p == 4) {
    mostrarBotonesSiNo();
  } else if (p == 9) {
    mostrarBoton(boton_aceptar);
  } else if (esFinal(p)) {
    dibujarBoton(boton_creditos);
  }
}

// pantalla de creditos

function mostrarCreditos() {
  background(135, 206, 235);
  noStroke();
  textAlign(CENTER, CENTER);
  fill(0, 47, 130);

  for (let i = 0; i < lineasCreditos.length; i++) {
    if (i == 0) {
      textFont(miFuente3);
      textSize(40);
    } else {
      textFont(miFuente4);
      textSize(22);
    }
    text(lineasCreditos[i], width / 2, posicionLinea(i));
  }

  //empiezan de nuevo
  if (posicionLinea(lineasCreditos.length - 1) < -espacioLineas) {
    inicioCreditos = millis();
  }

  //franja de abajo para que el texto pase por detras del boton
  fill(135, 206, 235);
  rect(0, 365, width, 85);
  dibujarBoton(boton_reiniciar);
}

// devuelve la altura de cada linea: con el tiempo van subiendo
function posicionLinea(i) {
  return 380 + i * espacioLineas - (millis() - inicioCreditos) * velocidadCreditos;
}

function mostrarFondo(numero) {
  background(0);
  image(imagenes[numero], 0, 0, 800, 450);
}

function mostrarTexto(texto) {
  fill(0);
  rect(29, 368, 740, 70);

  fill(255);
  textFont(miFuente4);
  textSize(20);
  textAlign(LEFT, TOP);
  text(texto, 35, 375);
}

// se ilumina cuando pasa el mouse
function dibujarZona(zona) {
  if (dentroDe(zona)) {
    noStroke();
    fill(255, 255, 255, 70);
    rect(zona.x, zona.y, zona.w, zona.h);
  }
}

// botones

function dentroDe(boton) {
  return mouseX > boton.x && mouseX < boton.x + boton.w &&
         mouseY > boton.y && mouseY < boton.y + boton.h;
}

// botones azules (JUGAR, CREDITOS y REINICIAR)
function dibujarBoton(boton) {
  let hover = dentroDe(boton);
  strokeWeight(2);
  stroke(180);
  if (hover) {
    fill(0, 47, 130);
  } else {
    fill(79, 92, 182);
  }
  rect(boton.x, boton.y, boton.w, boton.h, 8);

  noStroke();
  fill(255);
  textFont(miFuente2);
  textSize(20);
  textAlign(CENTER, CENTER);
  text(boton.label, boton.x + boton.w / 2, boton.y + boton.h / 2);
}

// botones de la historia (SI, NO, aceptar)
function mostrarBoton(boton) {
  fill(255);
  rect(boton.x, boton.y, boton.w, boton.h);
  fill(0);

  textFont(miFuente4);
  textSize(20);
  textAlign(CENTER, CENTER);
  let cx = boton.x + boton.w / 2;
  let cy = boton.y + boton.h / 2;
  text(boton.label, cx, cy);
}

function mostrarBotonesSiNo() {
  mostrarBoton(boton_si);
  mostrarBoton(boton_no);
}

// pantalla de inicio

function dibujarInicio() {
  background(173, 230, 238);

  let anchoFondo = 800;
  let altoFondo = anchoFondo * imgInicio.height / imgInicio.width;
  image(imgInicio, 0, height - altoFondo + 40, anchoFondo, altoFondo);

  textFont(miFuente3);
  textSize(42);
  textAlign(CENTER, CENTER);
  stroke(0, 47, 130);
  strokeWeight(2);
  fill(255);
  text("pole position: bizarre", width / 2, 45);
  noStroke();

  dibujarBoton(boton_jugar);
}

// musica

function iniciarMusica(sonido, volumen) {
  if (!musicaIniciada) {
    sonido.setVolume(volumen);
    sonido.loop();
    musicaIniciada = true;
  }
}
