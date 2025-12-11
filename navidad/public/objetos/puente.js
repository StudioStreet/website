import * as THREE from '../js/three.module.js';

export default function ObjPuente({ x, y, z }) {

  // ===============================
  // MATERIAL
  // ===============================
  var materialPuente = new THREE.MeshLambertMaterial({
    color: 0x8B4513
  });

  // ===============================
  // BASE DEL PUENTE
  // ===============================
  var geometryTablon = new THREE.BoxGeometry(350, 5, 40);
  var puenteBase = new THREE.Mesh(geometryTablon, materialPuente);
  puenteBase.position.set(0, 0, 0);
  puenteBase.rotation.y = -0.3;

  // ===============================
  // BARANDALES
  // ===============================
  var geometryBarandal = new THREE.BoxGeometry(350, 4, 5);

  // barandal izquierdo
  var barandal1 = new THREE.Mesh(geometryBarandal, materialPuente);
  barandal1.position.set(0, 20, -20);
  barandal1.rotation.y = -0.3;

  // barandal derecho
  var barandal2 = new THREE.Mesh(geometryBarandal, materialPuente);
  barandal2.position.set(0, 20, 20);
  barandal2.rotation.y = -0.3;

  // ===============================
  // GRUPO 
  // ===============================
  var puente = new THREE.Group();
  puente.add(puenteBase);
  puente.add(barandal1);
  puente.add(barandal2);

  puente.position.set(x, y, z);

  return puente;
}
