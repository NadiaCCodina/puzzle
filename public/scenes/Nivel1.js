import NivelBase from './NivelBase.js';

export default class Nivel1 extends NivelBase {
    constructor() {
    super('Nivel 1', 'fondo', [
      { key: 'img1', width: 141, height: 241, scale:0.3,scaleImagen:0.4 },
      { key: 'img2', width: 100, height: 100, scale:0.7,scaleImagen:1 },
      { key: 'img3', width: 426, height: 297, scale:0.3, scaleImagen:0.4},
      { key: 'img4', width: 259, height: 300, scale:0.3, scaleImagen:0.4 },
      { key: 'img5', width: 240, height: 210, scale:0.3, scaleImagen:0.4}
    ], 0.3, 20000, 240);
    this.nivelActual = 1;
    this.nextSceneKey = 'Nivel 2';
  }
}