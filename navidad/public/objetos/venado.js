import * as THREE from '../js/three.module.js';
export default function Obj12({x, y, z}) {


    // MATERIAL GENERAL 
    var cafe = new THREE.MeshLambertMaterial({ color: 0x8B5A2B });
    var oscuro = new THREE.MeshLambertMaterial({ color: 0x4A2C14 });
    var piel = new THREE.MeshLambertMaterial({ color: 0xCFA27A });
    var negro = new THREE.MeshLambertMaterial({ color: 0x000000 });
    var rojo = new THREE.MeshLambertMaterial({ color: 0xFF0000 });

    // CUERPO 
    var cuerpoGeo = new THREE.BoxGeometry(20, 12, 10);
    var cuerpo = new THREE.Mesh(cuerpoGeo, cafe);
    cuerpo.position.set(0, 15, 0);

    // CABEZA 
    var cabezaGeo = new THREE.BoxGeometry(10, 10, 10);
    var cabeza = new THREE.Mesh(cabezaGeo, cafe);
    cabeza.position.set(15, 22, 0);

    // HOCICO 
    var hocicoGeo = new THREE.BoxGeometry(5, 4, 5);
    var hocico = new THREE.Mesh(hocicoGeo, piel);
    hocico.position.set(20, 20, 0);

    // NARIZ ROJA 
    var narizGeo = new THREE.BoxGeometry(2.5, 2.5, 2.5);
    var nariz = new THREE.Mesh(narizGeo, rojo);
    nariz.position.set(23, 20, 0);

    // OJOS 
    var ojoGeo = new THREE.BoxGeometry(2, 2, 2);
    var ojo1 = new THREE.Mesh(ojoGeo, negro);
    ojo1.position.set(17, 24, 5);

    var ojo2 = new THREE.Mesh(ojoGeo, negro);
    ojo2.position.set(17, 24, -3);

    //  PATAS 
    var pataGeo = new THREE.BoxGeometry(4, 12, 4);

    var pata1 = new THREE.Mesh(pataGeo, oscuro);
    pata1.position.set(-6, 6, 4);

    var pata2 = new THREE.Mesh(pataGeo, oscuro);
    pata2.position.set(6, 6, 4);

    var pata3 = new THREE.Mesh(pataGeo, oscuro);
    pata3.position.set(-6, 6, -4);

    var pata4 = new THREE.Mesh(pataGeo, oscuro);
    pata4.position.set(6, 6, -4);

    // CUERNOS 
    var cuernoGeo = new THREE.BoxGeometry(2, 8, 2);

    var cuerno1 = new THREE.Mesh(cuernoGeo, piel);
    cuerno1.position.set(13, 30, 3);

    var cuerno2 = new THREE.Mesh(cuernoGeo, piel);
    cuerno2.position.set(13, 30, -3);

    //  GRUPO FINAL
    var venado = new THREE.Group();
    venado.add( cuerpo, cabeza, hocico, nariz, ojo1, ojo2, pata1, pata2, pata3, pata4, cuerno1, cuerno2);

    venado.position.set(x, y, z);

    return venado;
}
