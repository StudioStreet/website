import * as THREE from '../js/three.module.js';

export default function ObjBaston({x, y, z}) {

  // ===============================
  // MATERIALES
  // ===============================
  var blancoMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
  var rojoMat   = new THREE.MeshLambertMaterial({ color: 0xCC0000 });

  // ===============================
  // PALO BLANCO
  // ===============================
  var paloGeo = new THREE.CylinderGeometry(0.6, 0.6, 12, 12);
  var palo = new THREE.Mesh(paloGeo, blancoMat);
  palo.position.set(0, 6, 0);
  palo.castShadow = true;

  // ===============================
  // RAYA ROJA
  // ===============================
  var rayaGeo = new THREE.CylinderGeometry(0.45, 0.45, 12, 12);
  var raya = new THREE.Mesh(rayaGeo, rojoMat);
  raya.position.set(0, 6, 0.9);
  raya.castShadow = true;
  // ===============================
  // GRUPO
  // ===============================
  var baston = new THREE.Group();
  baston.add(palo);
  baston.add(raya);

  baston.position.set(x, y, z);

  return baston;
}

