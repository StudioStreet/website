import * as THREE from '../js/three.module.js';
export default function Obj03({x,y,z}){

  // Material de la caja
  var cajaMaterial = new THREE.MeshStandardMaterial({
    color: 0xFF0000, 
  });

  // Material del listón
  var listonMaterial = new THREE.MeshStandardMaterial({
    color: 0xFFD700, 
  });

  // Cuerpo principal de la caja
  var cajaGeo = new THREE.BoxGeometry(3, 3, 3);
  var cajaMesh = new THREE.Mesh(cajaGeo, cajaMaterial);
  cajaMesh.castShadow = true;
  cajaMesh.receiveShadow = true;

  // Listón vertical
  var listonVGeo = new THREE.BoxGeometry(0.3, 3.2, 3.1);
  var listonVMesh = new THREE.Mesh(listonVGeo, listonMaterial);
  listonVMesh.position.set(0, 0, 0);

  // Listón horizontal
  var listonHGeo = new THREE.BoxGeometry(3.1, 3.2, 0.3);
  var listonHMesh = new THREE.Mesh(listonHGeo, listonMaterial);
  listonHMesh.position.set(0, 0, 0);

 

  // Grupo 
  var regalo = new THREE.Group();
  regalo.add(cajaMesh, listonVMesh, listonHMesh);
  regalo.position.set(x, y, z);

  return regalo;
}
