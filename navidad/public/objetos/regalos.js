import * as THREE from '../js/three.module.js';
export default function Obj10({x,y,z}){

    // regalossencillos
    function crearRegalo(px, py, pz, colorCaja, colorCinta) {

        // Caja
        var caja = new THREE.Mesh(
            new THREE.BoxGeometry(20, 20, 20),
            new THREE.MeshLambertMaterial({ color: colorCaja })
        );

        // Listón vertical
        var cintaV = new THREE.Mesh(
            new THREE.BoxGeometry(3, 22, 22),
            new THREE.MeshLambertMaterial({ color: colorCinta })
        );

        // Listón horizontal
        var cintaH = new THREE.Mesh(
            new THREE.BoxGeometry(22, 22, 3),
            new THREE.MeshLambertMaterial({ color: colorCinta })
        );

        // Moñitos 
        var mono1 = new THREE.Mesh(
            new THREE.SphereGeometry(4, 10, 10),
            new THREE.MeshLambertMaterial({ color: colorCinta })
        );

        var mono2 = new THREE.Mesh(
            new THREE.SphereGeometry(4, 10, 10),
            new THREE.MeshLambertMaterial({ color: colorCinta })
        );

        mono1.position.set(5, 12, 0);
        mono2.position.set(-5, 12, 0);

        // Grupo final 
        var regalo = new THREE.Group();
        regalo.add(caja, cintaV, cintaH, mono1, mono2);

        regalo.position.set(px, py, pz);

        return regalo;
    }

    //  REGALOS AMONTONADOS 
    var r1 = crearRegalo(0, 0, 0, 0xFF5555, 0xFFFFFF);
    r1.scale.set(1.3, 1.3, 1.3);

    var r2 = crearRegalo(18, 15, -5, 0x55AAFF, 0xFFFF00);
    r2.scale.set(1.1, 1.1, 1.1);

    var r3 = crearRegalo(-18, 15, 4, 0x33DD66, 0xFF00FF);

    var r4 = crearRegalo(30, 0, 10, 0xFFAA00, 0x222222);
    r4.scale.set(0.8, 0.8, 0.8);

    var r5 = crearRegalo(-25, -2, -8, 0xAA66FF, 0xFFFFFF);
    r5.scale.set(0.7, 0.7, 0.7);

    // --- GRUPO FINAL ---
    var regalos = new THREE.Group();
    regalos.add(r1, r2, r3, r4, r5);

    regalos.position.set(x, y, z);

    return regalos;
}

