import * as THREE from '../js/three.module.js';

export default function ObjArbol({x, y, z}) {

  // MATERIALES
  var troncoMat   = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
  var copaMat     = new THREE.MeshLambertMaterial({ color: 0x006400 });
  var estrellaMat = new THREE.MeshLambertMaterial({ color: 0xFFD700 });

  var esferaMat   = new THREE.MeshLambertMaterial({ color: 0xff3333 });
  var esferaMat2  = new THREE.MeshLambertMaterial({ color: 0x33aaff });
  var esferaMat3  = new THREE.MeshLambertMaterial({ color: 0xffff33 });
  var esferaMat4  = new THREE.MeshLambertMaterial({ color: 0x33ff33 });

  // GEOMETRÍAS 
  var tronco = new THREE.Mesh(
    new THREE.CylinderGeometry(5, 5, 20, 16),
    troncoMat
  );
  tronco.position.set(0, 10, 0);

  var copa1 = new THREE.Mesh(
    new THREE.ConeGeometry(25, 30, 32),
    copaMat
  );
  copa1.position.set(0, 30, 0);

  var copa2 = new THREE.Mesh(
    new THREE.ConeGeometry(20, 28, 32),
    copaMat
  );
  copa2.position.set(0, 45, 0);

  var copa3 = new THREE.Mesh(
    new THREE.ConeGeometry(14, 26, 32),
    copaMat
  );
  copa3.position.set(0, 60, 0);

  var estrella = new THREE.Mesh(
    new THREE.OctahedronGeometry(4),
    estrellaMat
  );
  estrella.position.set(0, 74, 0);



  // ESFERAS 1
  var esferaGeo = new THREE.SphereGeometry(3, 16, 16);
  var e1  = new THREE.Mesh(esferaGeo, esferaMat);  e1.position.set(10,29,13);
  var e2  = new THREE.Mesh(esferaGeo, esferaMat2); e2.position.set(-10,29,13);
  var e3  = new THREE.Mesh(esferaGeo, esferaMat3); e3.position.set(10,29,-13);
  var e4  = new THREE.Mesh(esferaGeo, esferaMat4); e4.position.set(-10,29,-13);
// ESFERAS 2
  var e5  = new THREE.Mesh(esferaGeo, esferaMat);  e5.position.set(8,45,8);
  var e6  = new THREE.Mesh(esferaGeo, esferaMat2); e6.position.set(-8,45,8);
  var e7  = new THREE.Mesh(esferaGeo, esferaMat3); e7.position.set(8,45,-8);
  var e8  = new THREE.Mesh(esferaGeo, esferaMat4); e8.position.set(-8,45,-8);
// ESFERAS 3
  var e9  = new THREE.Mesh(esferaGeo, esferaMat);  e9.position.set(6,55,6);
  var e10 = new THREE.Mesh(esferaGeo, esferaMat2); e10.position.set(-6,55,6);
  var e11 = new THREE.Mesh(esferaGeo, esferaMat3); e11.position.set(6,55,-6);
  var e12 = new THREE.Mesh(esferaGeo, esferaMat4); e12.position.set(-6,55,-6);

  // GRUPO
  var arbol = new THREE.Group();
  arbol.add( tronco, copa1, copa2, copa3, estrella,  e1,e2,e3,e4, e5,e6,e7,e8,e9,e10,e11,e12);
  arbol.position.set(x, y, z);

  return arbol;
}
