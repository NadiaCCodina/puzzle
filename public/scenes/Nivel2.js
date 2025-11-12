import NivelBase from './NivelBase.js';

export default class Nivel2 extends NivelBase {
  constructor() {
    super('Nivel 2', 'fondo2', [
      { key: 'img6', width: 666, height: 600, scale: 0.1, scaleImagen: 0.15},
      { key: 'img7', width: 170, height: 140, scale: 0.6 , scaleImagen: 0.7},
      { key: 'img8', width: 433, height: 300, scale: 0.3, scaleImagen: 0.3 },
      { key: 'img9', width: 333, height: 400, scale: 0.25, scaleImagen: 0.3 },
      { key: 'img11', width: 666, height: 666, scale: 0.15, scaleImagen: 0.2 },
      { key: 'img12', width: 600, height: 600, scale: 0.15, scaleImagen: 0.2 }],
      0.2, 25000, 190);
    this.nivelActual = 2;
    this.nextSceneKey = 'Nivel 3';
  }
}