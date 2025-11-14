
import Transicion from './scenes/Transicion.js';
import Nivel1 from './scenes/Nivel1.js';
import Nivel2 from './scenes/Nivel2.js';
import Nivel3 from './scenes/Nivel3.js';
import Nivel4 from './scenes/Nivel4.js';
import Nivel5 from './scenes/Nivel5.js';
import FinJuego from './scenes/FinJuego.js';
//import Login from './scenes/Login.js';
import Registro from './scenes/Registro.js'
import Menu from "./scenes/Menu.js";
import MenuInicio from "./scenes/MenuInicio.js";
import Inicio from "./scenes/Inicio.js";


const config = {
  type: Phaser.AUTO,
  width: 1340, 
  height: 900,
  backgroundColor: '#96d2ff',
  physics: { default: 'arcade' },
  scene: [  Registro,Inicio,MenuInicio, Nivel1,Nivel2, Nivel3,Nivel4,Transicion, FinJuego,Menu, Nivel5],
};

new Phaser.Game(config);


function applyCssScale() {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    const ww = window.innerWidth;
    const wh = window.innerHeight;
    const scale = Math.min(ww / config.width, wh / config.height);

    // TAMAÑO DE CANVA BASE
    canvas.style.width = config.width + 'px';
    canvas.style.height = config.height + 'px';

    // TRANSFORM DE ESCALA
    canvas.style.transformOrigin = 'top left';
    canvas.style.transform = `scale(${scale})`;

    // CENTRA
    const offsetX = (ww - config.width * scale) / 2;
    const offsetY = (wh - config.height * scale) / 2;
    canvas.style.position = 'absolute';
    canvas.style.left = `${offsetX}px`;
    canvas.style.top = `${offsetY}px`;
}

// CREA CANVA Y AJUSTA ESCALA
function waitForCanvasThenApply() {
    const check = setInterval(() => {
        const canvas = document.querySelector('canvas');
        if (canvas) {
            clearInterval(check);
            applyCssScale();
            window.addEventListener('resize', applyCssScale);
        }
    }, 50);
}

waitForCanvasThenApply();


