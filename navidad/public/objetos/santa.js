import * as THREE from '../js/three.module.js';
export default function Obj06({x,y,z}){


// SANTA CLAUS 
// CUERPO
var cuerpoGeo = new THREE.SphereGeometry(18, 32, 32);
var cuerpoMat = new THREE.MeshLambertMaterial({ color: 0xFF0000 });
var cuerpo = new THREE.Mesh(cuerpoGeo, cuerpoMat);
cuerpo.position.set(0, 18, 0);
//scene.add(cuerpo);

// CABEZA
var cabezaGeo = new THREE.SphereGeometry(10, 32, 32);
var cabezaMat = new THREE.MeshLambertMaterial({ color: 0xFFE0BD });
var cabeza = new THREE.Mesh(cabezaGeo, cabezaMat);
cabeza.position.set(0, 36, 0);
//scene.add(cabeza);

// OJOS
var ojoGeo = new THREE.SphereGeometry(1.5, 16, 16);
var ojoMat = new THREE.MeshLambertMaterial({ color: 0x000000 });

var ojo1 = new THREE.Mesh(ojoGeo, ojoMat);
ojo1.position.set(-3, 38, 8);
var ojo2 = new THREE.Mesh(ojoGeo, ojoMat);
ojo2.position.set(3, 38, 8);
//scene.add(ojo1);
//scene.add(ojo2);

// BOCA
var bocaGeo = new THREE.BoxGeometry(4, 1, 1);
var bocaMat = new THREE.MeshLambertMaterial({ color: 0x000000 });
var boca = new THREE.Mesh(bocaGeo, bocaMat);
boca.position.set(0, 33, 9);
//scene.add(boca);

// BARBA
var barbaGeo = new THREE.SphereGeometry(6, 20, 20);
var barbaMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var barba = new THREE.Mesh(barbaGeo, barbaMat);
barba.position.set(0, 30, 6);
//scene.add(barba);

// GORRO BASE
var gorroBaseGeo = new THREE.CylinderGeometry(8, 8, 4, 20);
var gorroBaseMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var gorroBase = new THREE.Mesh(gorroBaseGeo, gorroBaseMat);
gorroBase.position.set(0, 43, 0);
//scene.add(gorroBase);

// GORRO CONO
var gorroGeo = new THREE.ConeGeometry(8, 18, 20);
var gorroMat = new THREE.MeshLambertMaterial({ color: 0xFF0000 });
var gorro = new THREE.Mesh(gorroGeo, gorroMat);
gorro.position.set(0, 52, 0);
//scene.add(gorro);

// BORLA
var borlaGeo = new THREE.SphereGeometry(3, 16, 16);
var borlaMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var borla = new THREE.Mesh(borlaGeo, borlaMat);
borla.position.set(0, 62, 0);
//scene.add(borla);

// CINTURÓN
var cinchoGeo = new THREE.CylinderGeometry(20, 20, 2, 32);
var cinchoMat = new THREE.MeshLambertMaterial({ color: 0x000000 });
var cincho = new THREE.Mesh(cinchoGeo, cinchoMat);
cincho.position.set(0, 18, 0);
//scene.add(cincho);

// HEBILLA
var hebillaGeo = new THREE.BoxGeometry(5, 5, 1);
var hebillaMat = new THREE.MeshLambertMaterial({ color: 0xFFD700 });
var hebilla = new THREE.Mesh(hebillaGeo, hebillaMat);
hebilla.position.set(0, 18, 20);
//scene.add(hebilla);

// BRAZOS

var brazoGeo = new THREE.CylinderGeometry(3, 3, 18, 16);
var brazoMat = new THREE.MeshLambertMaterial({ color: 0xFF0000 });

var brazo1 = new THREE.Mesh(brazoGeo, brazoMat);
brazo1.rotation.z = 1.26;
brazo1.position.set(-18, 25, 0);

var brazo2 = new THREE.Mesh(brazoGeo, brazoMat);
brazo2.rotation.z = -1.26;
brazo2.position.set(18, 25, 0);

//scene.add(brazo1);
//scene.add(brazo2);

// MANOS
var manoGeo = new THREE.SphereGeometry(3.5, 16, 16);
var manoMat = new THREE.MeshLambertMaterial({ color: 0xFFE0BD });

var mano1 = new THREE.Mesh(manoGeo, manoMat);
mano1.position.set(-26, 25, 0);

var mano2 = new THREE.Mesh(manoGeo, manoMat);
mano2.position.set(26, 25, 0);

//scene.add(mano1);
//scene.add(mano2);

// PIES

var pieGeo = new THREE.CylinderGeometry(5, 5, 10, 16);
var pieMat = new THREE.MeshLambertMaterial({ color: 0xFF0000 });

var pie1 = new THREE.Mesh(pieGeo, pieMat);
pie1.position.set(-7, 6, 0);

var pie2 = new THREE.Mesh(pieGeo, pieMat);
pie2.position.set(7, 6, 0);

//scene.add(pie1);
//scene.add(pie2);

// ZAPATOS
var zapGeo = new THREE.BoxGeometry(8, 4, 12);
var zapMat = new THREE.MeshLambertMaterial({ color: 0x000000 });

var zap1 = new THREE.Mesh(zapGeo, zapMat);
zap1.position.set(-7, 2, 4);

var zap2 = new THREE.Mesh(zapGeo, zapMat);
zap2.position.set(7, 2, 4);

//scene.add(zap1);
//scene.add(zap2);


// GRUPO 

var santa = new THREE.Group();
santa.add(cuerpo, cabeza, ojo1, ojo2, boca, barba,gorroBase, gorro, borla, cincho, hebilla, brazo1, brazo2, mano1, mano2, pie1, pie2, zap1, zap2
);

santa.position.set(-392, 1, 60);


    return santa;
}
