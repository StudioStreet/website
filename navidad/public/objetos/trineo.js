import * as THREE from '../js/three.module.js';

export default function ObjTrineoConRegalos({x,y,z}){

  // ===============================
  // MATERIALES
  // ===============================
  var materialRojo   = new THREE.MeshLambertMaterial({ color: 0xB22222 });
  var materialCafe   = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
  var materialMetal  = new THREE.MeshLambertMaterial({ color: 0xCCCCCC });

  var materialRegalo1 = new THREE.MeshLambertMaterial({ color: 0xFF0000 });
  var materialRegalo2 = new THREE.MeshLambertMaterial({ color: 0x00FF00 });
  var materialRegalo3 = new THREE.MeshLambertMaterial({ color: 0x0000FF });
  var materialRegalo4 = new THREE.MeshLambertMaterial({ color: 0xFFFF00 });

  // ===============================
  // TRINEO
  // ===============================
  var geoBase = new THREE.BoxGeometry(60,5,25);
  var base = new THREE.Mesh(geoBase, materialRojo);
  base.position.set(0,5,0);

  var geoRespaldo = new THREE.BoxGeometry(5,20,25);
  var respaldo = new THREE.Mesh(geoRespaldo, materialRojo);
  respaldo.position.set(-27,16,0);

  var geoAsiento = new THREE.BoxGeometry(40,5,25);
  var asiento = new THREE.Mesh(geoAsiento, materialRojo);
  asiento.position.set(5,10,0);

  var geoPatin = new THREE.CylinderGeometry(1.5,1.5,70,16);

  var patin1 = new THREE.Mesh(geoPatin, materialMetal);
  patin1.rotation.z = 1.57;
  patin1.position.set(0,0,-13);

  var patin2 = new THREE.Mesh(geoPatin, materialMetal);
  patin2.rotation.z = 1.57;
  patin2.position.set(0,0,13);

  var geoCurva = new THREE.TorusGeometry(10,1.5,16,100,3.14);

  var curva1 = new THREE.Mesh(geoCurva, materialMetal);
  curva1.rotation.y = 1.57;
  curva1.position.set(35,2,-13);

  var curva2 = new THREE.Mesh(geoCurva, materialMetal);
  curva2.rotation.y = 1.57;
  curva2.position.set(35,2,13);

  var geoBarra = new THREE.CylinderGeometry(1,1,45,12);

  var barra1 = new THREE.Mesh(geoBarra, materialCafe);
  barra1.rotation.z = 1.57;
  barra1.position.set(10,15,-13);

  var barra2 = new THREE.Mesh(geoBarra, materialCafe);
  barra2.rotation.z = 1.57;
  barra2.position.set(10,15,13);

  // ===============================
  // REGALOS
  // ===============================
  var regalo1 = new THREE.Mesh(new THREE.BoxGeometry(12,10,10), materialRegalo1);
  regalo1.position.set(5,18,0);

  var regalo2 = new THREE.Mesh(new THREE.BoxGeometry(10,8,8), materialRegalo2);
  regalo2.position.set(-5,15,-10);

  var regalo3 = new THREE.Mesh(new THREE.BoxGeometry(8,6,6), materialRegalo3);
  regalo3.position.set(0,14,10);

  var regalo4 = new THREE.Mesh(new THREE.BoxGeometry(6,6,6), materialRegalo4);
  regalo4.position.set(12,16,-5);


  // ===============================
  // GRUPO FINAL
  // ===============================
  var trineo = new THREE.Group();

  trineo.add( base, respaldo, asiento, patin1, patin2, curva1, curva2, barra1, barra2, regalo1, regalo2, regalo3, regalo4);

  trineo.position.set(x,y,z);
  return trineo;
}
