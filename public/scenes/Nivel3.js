import NivelBase from './NivelBase.js';

export default class Nivel3 extends NivelBase {
  constructor() {
    super('Nivel 3', 'fondo3', [
      { key: 'img14', width: 200, height: 200, scale:0.47, scaleImagen: 0.45  },
      { key: 'img15', width: 200, height: 200, scale:0.47 , scaleImagen: 0.45 },
      { key: 'img16', width: 333, height: 200, scale: 0.52 , scaleImagen: 0.42},
      { key: 'img17', width: 200, height: 200, scale:0.52 , scaleImagen: 0.42 },
      { key: 'img18', width: 166, height: 200, scale: 0.47, scaleImagen: 0.42 },
      { key: 'img19', width: 133, height: 200, scale: 0.52, scaleImagen: 0.42 },
    
      { key: 'img21', width: 300, height: 250, scale: 0.34, scaleImagen: 0.40 },
        { key: 'img20', width: 200, height: 500, scale:0.27, scaleImagen: 0.25 }
    ], 0.3, 35000, 140);
    this.nivelActual = 3;
    this.nextSceneKey = "Nivel 4";
  }
}
