import * as THREE from '../js/three.module.js';
export default function Obj08({x,y,z}){
// VALLA DE MADERA 

// material madera
var maderaMat = new THREE.MeshLambertMaterial({ color: 0x8B5A2B });

// ---- tablones verticales ----
var tabla1Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla1 = new THREE.Mesh(tabla1Geo, maderaMat);
tabla1.position.set(-30, 15, 0);

var tabla2Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla2 = new THREE.Mesh(tabla2Geo, maderaMat);
tabla2.position.set(-20, 15, 0);

var tabla3Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla3 = new THREE.Mesh(tabla3Geo, maderaMat);
tabla3.position.set(-10, 15, 0);

var tabla4Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla4 = new THREE.Mesh(tabla4Geo, maderaMat);
tabla4.position.set(0, 15, 0);

var tabla5Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla5 = new THREE.Mesh(tabla5Geo, maderaMat);
tabla5.position.set(10, 15, 0);

var tabla6Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla6 = new THREE.Mesh(tabla6Geo, maderaMat);
tabla6.position.set(20, 15, 0);

var tabla7Geo = new THREE.BoxGeometry(3.5, 30, 2);
var tabla7 = new THREE.Mesh(tabla7Geo, maderaMat);
tabla7.position.set(30, 15, 0);

// ---- puntas en pico ----
var picoGeo = new THREE.ConeGeometry(1.6, 4, 4);

var pico1 = new THREE.Mesh(picoGeo, maderaMat);
pico1.position.set(-30, 31.5, 0);
pico1.rotation.x = 3.1416;

var pico2 = new THREE.Mesh(picoGeo, maderaMat);
pico2.position.set(-20, 31.5, 0);
pico2.rotation.x = 3.1416;

var pico3 = new THREE.Mesh(picoGeo, maderaMat);
pico3.position.set(-10, 31.5, 0);
pico3.rotation.x = 3.1416;

var pico4 = new THREE.Mesh(picoGeo, maderaMat);
pico4.position.set(0, 31.5, 0);
pico4.rotation.x = 3.1416;

var pico5 = new THREE.Mesh(picoGeo, maderaMat);
pico5.position.set(10, 31.5, 0);
pico5.rotation.x = 3.1416;

var pico6 = new THREE.Mesh(picoGeo, maderaMat);
pico6.position.set(20, 31.5, 0);
pico6.rotation.x = 3.1416;

var pico7 = new THREE.Mesh(picoGeo, maderaMat);
pico7.position.set(30, 31.5, 0);
pico7.rotation.x = 3.1416;

// ---- travesaños ----
var barraGeo = new THREE.BoxGeometry(72, 3.5, 3);

var barra1 = new THREE.Mesh(barraGeo, maderaMat);
barra1.position.set(0, 8, 0);

var barra2 = new THREE.Mesh(barraGeo, maderaMat);
barra2.position.set(0, 22, 0);

// ---- refuerzos ----
var refGeo = new THREE.BoxGeometry(72, 3.5, 2);

var ref1 = new THREE.Mesh(refGeo, maderaMat);
ref1.position.set(0, 8, -4);

var ref2 = new THREE.Mesh(refGeo, maderaMat);
ref2.position.set(0, 22, -4);

// ---- Grupo ----
var valla = new THREE.Group();
valla.add(tabla1, tabla2, tabla3, tabla4, tabla5, tabla6, tabla7, pico1, pico2, pico3, pico4, pico5, pico6, pico7, barra1, barra2, ref1, ref2);

// scene.add

valla.position.set(0, 0, 0);  

valla.position.set(x, y, z);


    return valla;
}
