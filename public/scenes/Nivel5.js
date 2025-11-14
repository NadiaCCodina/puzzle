import NivelBase from './NivelBase.js';

export default class Nivel5 extends NivelBase {
    constructor() {
        super('Nivel 5', 'fondoMario', [
            { key: 'img31', width: 200, height: 300, scale: 0.33, scaleImagen: 0.35 },
            { key: 'img32', width: 200, height: 350, scale: 0.33, scaleImagen: 0.35 },
            { key: 'img33', width: 233, height: 300, scale: 0.33, scaleImagen: 0.35 },
            { key: 'img34', width: 200, height: 300, scale: 0.33, scaleImagen: 0.35 },
            { key: 'img35', width: 200, height: 350, scale: 0.33, scaleImagen: 0.35 },
        ] ,0.3, 35000, 185);
         this.nivelActual = 5;
    this.nextSceneKey = 'Final del Juego';
    }
}