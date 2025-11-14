import NivelBase from './NivelBase.js';

export default class Nivel4 extends NivelBase {
    constructor() {
        super('Nivel 4', 'fondo4', [
            { key: 'img22', width: 400, height: 400, scale: 0.24, scaleImagen: 0.25 },
            { key: 'img23', width: 400, height: 500, scale: 0.22, scaleImagen: 0.25 },
            { key: 'img24', width: 400, height: 500, scale: 0.22, scaleImagen: 0.25 },
            { key: 'img25', width: 400, height: 500, scale: 0.23, scaleImagen: 0.20 },
            { key: 'img26', width: 400, height: 500, scale: 0.23, scaleImagen: 0.25 },
            { key: 'img27', width: 426, height: 426, scale: 0.23, scaleImagen: 0.25 },
            { key: 'img28', width: 426, height: 426, scale: 0.23, scaleImagen: 0.25 },
            { key: 'img29', width: 426, height: 426, scale: 0.23, scaleImagen: 0.25 },
            { key: 'img30', width: 426, height: 426, scale: 0.23, scaleImagen: 0.25 },
        ], 0.3, 35000, 117);
         this.nivelActual = 4;
    this.nextSceneKey = 'Cuaderno Completado';
    }
}