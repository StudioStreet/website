import * as THREE from '../js/three.module.js';

export default function ObjGalleta({ x, y, z }) {

  // ===============================
  // MATERIALES
  // ===============================
  var materialGalleta = new THREE.MeshLambertMaterial({ color: 0xC57A2A });
  var materialGlaze   = new THREE.MeshLambertMaterial({ color: 0xF5D6A5 });
  var materialGomaR   = new THREE.MeshLambertMaterial({ color: 0xFF3366 });
  var materialGomaG   = new THREE.MeshLambertMaterial({ color: 0x33FF77 });
  var materialGomaB   = new THREE.MeshLambertMaterial({ color: 0x3366FF });
  var materialGomaY   = new THREE.MeshLambertMaterial({ color: 0xFFFF66 });

  // ===============================
  // CUERPO GALLETA
  // ===============================
  var geoCuerpo = new THREE.CylinderGeometry(25, 25, 3, 64);
  var cuerpo = new THREE.Mesh(geoCuerpo, materialGalleta);
  cuerpo.rotation.x = 1.57;
  cuerpo.position.set(0, 15, 0);

  // BORDE
  var geoBorde = new THREE.TorusGeometry(26, 1.4, 16, 100);
  var borde = new THREE.Mesh(geoBorde, materialGlaze);
  borde.position.set(0, 15.5, 0);

  // ===============================
  // OJOS
  // ===============================
  var geoOjo = new THREE.CylinderGeometry(1.5, 1.5, 1, 16);

  var ojo1 = new THREE.Mesh(geoOjo, materialGlaze);
  ojo1.rotation.x = 1.57;
  ojo1.position.set(8, 20.2, 2);

  var ojo2 = new THREE.Mesh(geoOjo, materialGlaze);
  ojo2.rotation.x = 1.57;
  ojo2.position.set(-8, 20.2, 2);

  // ===============================
  // BOCA
  // ===============================
  var geoBoca = new THREE.TorusGeometry(6, 0.8, 8, 50, Math.PI);
  var boca = new THREE.Mesh(geoBoca, materialGlaze);
  boca.rotation.x = 3.14;
  boca.position.set(0, 1.2, 2);

  // ===============================
  // GOMITAS 
  // ===============================
  var geoGoma = new THREE.SphereGeometry(2.2, 16, 12);

  var goma1 = new THREE.Mesh(geoGoma, materialGomaR);
  goma1.position.set(0, 8, 0);

  var goma2 = new THREE.Mesh(geoGoma, materialGomaG);
  goma2.position.set(-6, 16, 2);

  var goma3 = new THREE.Mesh(geoGoma, materialGomaB);
  goma3.position.set(6, 16, 2);

  var goma4 = new THREE.Mesh(geoGoma, materialGomaY);
  goma4.position.set(0, 1.6, 2);


  // ===============================
  // GRUPO 
  // ===============================
  var galleta = new THREE.Group();

  galleta.add(cuerpo, borde,ojo1, ojo2, boca, goma1, goma2, goma3, goma4);

  galleta.position.set(x, y, z);

  return galleta;
}
