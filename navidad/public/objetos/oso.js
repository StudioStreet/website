import * as THREE from '../js/three.module.js';

export default function ObjOso({ x, y, z }) {

  // ===============================
  // MATERIALES
  // ===============================
  var matOso    = new THREE.MeshLambertMaterial({ color: 0xFFFFFF }); 
  var matNariz = new THREE.MeshLambertMaterial({ color: 0x222222 });
  var matOjo   = new THREE.MeshLambertMaterial({ color: 0x000000 });
  var matBarriga = new THREE.MeshLambertMaterial({ color: 0xF7F7F7 });

  // ===============================
  // GRUPO 
  // ===============================
  var oso = new THREE.Group();

  // CUERPO
  var cuerpo = new THREE.Mesh(
    new THREE.SphereGeometry(12, 32, 32),
    matOso
  );
  cuerpo.position.set(0, 12, 0);
  oso.add(cuerpo);

  // CABEZA
  var cabeza = new THREE.Mesh(
    new THREE.SphereGeometry(8, 32, 32),
    matOso
  );
  cabeza.position.set(0, 28, 2);
  oso.add(cabeza);

  // OREJAS
  var oreja1 = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 16, 16),
    matOso
  );
  oreja1.position.set(-5, 34.5, 0);
  oso.add(oreja1);

  var oreja2 = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 16, 16),
    matOso
  );
  oreja2.position.set(5, 34.5, 0);
  oso.add(oreja2);

  // OJOS
  var ojo1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 12, 12),
    matOjo
  );
  ojo1.position.set(-2.3, 28.8, 10);
  oso.add(ojo1);

  var ojo2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 12, 12),
    matOjo
  );
  ojo2.position.set(2.3, 28.8, 10);
  oso.add(ojo2);

  // NARIZ
  var nariz = new THREE.Mesh(
    new THREE.SphereGeometry(2.2, 16, 16),
    matNariz
  );
  nariz.position.set(0, 26.5, 10);
  oso.add(nariz);

  // BRAZOS
  var brazoL = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.2, 8, 16),
    matOso
  );
  brazoL.rotation.z = 1.0;
  brazoL.position.set(-10, 18, 0);
  oso.add(brazoL);

  var brazoR = new THREE.Mesh(
    new THREE.CylinderGeometry(2.2, 2.2, 8, 16),
    matOso
  );
  brazoR.rotation.z = -1.0;
  brazoR.position.set(10, 18, 0);
  oso.add(brazoR);

  // PIERNAS
  var piernaL = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 10, 16),
    matOso
  );
  piernaL.position.set(-6, 4, 0);
  oso.add(piernaL);

  var piernaR = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 10, 16),
    matOso
  );
  piernaR.position.set(6, 4, 0);
  oso.add(piernaR);

  // BARRIGA
  var barriga = new THREE.Mesh(
    new THREE.SphereGeometry(6.5, 24, 24),
    matBarriga
  );
  barriga.position.set(0, 12, 7);
  oso.add(barriga);

  oso.position.set(x, y, z);

  return oso;
}
