import * as THREE from '../js/three.module.js';

export default function ObjCasa({x, y, z}) {
  // CASA DE JENGIBRE 

  // Materiales
  var baseMat    = new THREE.MeshLambertMaterial({ color: 0x8B4B2B });
  var techoMat   = new THREE.MeshLambertMaterial({ color: 0xAA3322 });
  var puertaMat  = new THREE.MeshLambertMaterial({ color: 0x663300 });
  var ventanaMat = new THREE.MeshLambertMaterial({ color: 0xFFF7E0 });
  var bolaMat    = new THREE.MeshLambertMaterial({ color: 0xFFFF00 });

  // Base
  var baseGeo = new THREE.BoxGeometry(18, 10, 12);
  var base = new THREE.Mesh(baseGeo, baseMat);
  base.position.set(0, 5, 0);
  base.castShadow = true;

  // Techo
  var techoGeo = new THREE.ConeGeometry(15, 6, 4);
  var techo = new THREE.Mesh(techoGeo, techoMat);
  techo.position.set(0, 13, 0);
  techo.rotation.set(0, 0.8, 0);
  techo.castShadow = true;

  // Puerta
  var puertaGeo = new THREE.BoxGeometry(3, 5, 0.5);
  var puerta = new THREE.Mesh(puertaGeo, puertaMat);
  puerta.position.set(0, 2.5, 6.3);

  // Ventanas
  var ventGeo = new THREE.BoxGeometry(2.5, 2.5, 0.5);

  var vent1 = new THREE.Mesh(ventGeo, ventanaMat);
  vent1.position.set(-4.5, 7, 6.3);

  var vent2 = new THREE.Mesh(ventGeo, ventanaMat);
  vent2.position.set(4.5, 7, 6.3);

  // Bola decorativa
  var bolaGeo = new THREE.SphereGeometry(0.8, 8, 8);
  var bola = new THREE.Mesh(bolaGeo, bolaMat);
  bola.position.set(0, 15, 0);

  // Agrupar
  var casa = new THREE.Group();
  casa.add(base,techo,puerta,vent1,vent2,bola,
  );

  casa.position.set(x, y, z);
  return casa;
}
