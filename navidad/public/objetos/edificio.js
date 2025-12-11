import * as THREE from '../js/three.module.js';

export default function ObjEdificio({ x, y, z }) {

  // ===============================
  // MATERIALES
  // ===============================
  var matFachada = new THREE.MeshLambertMaterial({ color: 0xE33BAB });
  var matMarco   = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
  var matVentOn  = new THREE.MeshLambertMaterial({ color: 0x8CFFFA });
  var matVentOff = new THREE.MeshLambertMaterial({ color: 0x19D1C9 });
  var matPuerta  = new THREE.MeshLambertMaterial({ color: 0x5A3825 });
  var matTecho   = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });

  // ===============================
  // CUERPO PRINCIPAL
  // ===============================
  var geoCuerpo = new THREE.BoxGeometry(60, 80, 40);
  var cuerpo = new THREE.Mesh(geoCuerpo, matFachada);
  cuerpo.position.set(0, 40, 0);

  // ===============================
  // MARCOS HORIZONTALES (pisos)
  // ===============================
  var marco1 = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 42), matMarco);
  marco1.position.set(0, 10, 0);

  var marco2 = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 42), matMarco);
  marco2.position.set(0, 25, 0);

  var marco3 = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 42), matMarco);
  marco3.position.set(0, 40, 0);

  var marco4 = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 42), matMarco);
  marco4.position.set(0, 55, 0);

  var marco5 = new THREE.Mesh(new THREE.BoxGeometry(62, 1, 42), matMarco);
  marco5.position.set(0, 70, 0);

  // ===============================
  // VENTANAS 
  // ===============================
  var geoVentana = new THREE.BoxGeometry(8, 8, 1);

  var v1  = new THREE.Mesh(geoVentana, matVentOn); 
   v1.position.set(-18, 15, 21);
  var v2  = new THREE.Mesh(geoVentana, matVentOff);
   v2.position.set(  0, 15, 21);
  var v3  = new THREE.Mesh(geoVentana, matVentOn); 
   v3.position.set( 18, 15, 21);

  var v4  = new THREE.Mesh(geoVentana, matVentOff);
   v4.position.set(-18, 30, 21);
  var v5  = new THREE.Mesh(geoVentana, matVentOn); 
   v5.position.set(  0, 30, 21);
  var v6  = new THREE.Mesh(geoVentana, matVentOff);
   v6.position.set( 18, 30, 21);

  var v7  = new THREE.Mesh(geoVentana, matVentOn); 
   v7.position.set(-18, 45, 21);
  var v8  = new THREE.Mesh(geoVentana, matVentOff);
   v8.position.set(  0, 45, 21);
  var v9  = new THREE.Mesh(geoVentana, matVentOn); 
   v9.position.set( 18, 45, 21);

  var v10 = new THREE.Mesh(geoVentana, matVentOff);
   v10.position.set(-18, 60, 21);
  var v11 = new THREE.Mesh(geoVentana, matVentOn);
    v11.position.set(  0, 60, 21);
  var v12 = new THREE.Mesh(geoVentana, matVentOff);
   v12.position.set( 18, 60, 21);

  // ===============================
  // PUERTA
  // ===============================
  var geoPuerta = new THREE.BoxGeometry(12, 18, 2);
  var puerta = new THREE.Mesh(geoPuerta, matPuerta);
  puerta.position.set(0, 9, 21.5);

  // ===============================
  // TECHO
  // ===============================
  var geoTecho = new THREE.BoxGeometry(64, 3, 44);
  var techo = new THREE.Mesh(geoTecho, matTecho);
  techo.position.set(0, 81.5, 0);

  // ===============================
  // GRUPO 
  // ===============================
  var edificio = new THREE.Group();

  edificio.add(
    cuerpo, marco1, marco2, marco3, marco4, marco5, v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,v11,v12, puerta, techo);

  edificio.position.set(x, y, z);

  return edificio;
}
