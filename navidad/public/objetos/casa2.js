import * as THREE from '../js/three.module.js';
export default function Obj011({x,y,z}){


// --- Paredes principales ---
var paredesGeo = new THREE.BoxGeometry(90, 45, 90);
var paredesMat = new THREE.MeshLambertMaterial({ color: 0xC49A6C }); 
var paredesMesh = new THREE.Mesh(paredesGeo, paredesMat);
paredesMesh.position.set(-50, 22.5, 150);
//scene.add(paredesMesh);

// --- Marco blanco (nieve) ---
var bordeGeo = new THREE.BoxGeometry(94, 4, 94);
var bordeMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var bordeMesh = new THREE.Mesh(bordeGeo, bordeMat);
bordeMesh.position.set(-50, 46, 150);
//scene.add(bordeMesh);

// --- Techo rojo navideño ---
var techoGeo = new THREE.ConeGeometry(70, 40, 4); 
var techoMat = new THREE.MeshLambertMaterial({ color: 0xAA0000 });
var techoMesh = new THREE.Mesh(techoGeo, techoMat);
techoMesh.rotation.y =0.785;
techoMesh.position.set(-50, 68, 150);
//scene.add(techoMesh);


// --- Chimenea ---
var chimGeo = new THREE.BoxGeometry(18, 28, 18);
var chimMat = new THREE.MeshLambertMaterial({ color: 0x7A4A25 });
var chimMesh = new THREE.Mesh(chimGeo, chimMat);
chimMesh.position.set(-30, 85, 149);
//scene.add(chimMesh);

// --- Nieve en chimenea ---
var chimNieveGeo = new THREE.BoxGeometry(20, 4, 20);
var chimNieveMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var chimNieveMesh = new THREE.Mesh(chimNieveGeo, chimNieveMat);
chimNieveMesh.position.set(-30, 101, 147);
//scene.add(chimNieveMesh);

// --- Puerta ---
var puertaGeo = new THREE.BoxGeometry(22, 30, 3);
var puertaMat = new THREE.MeshLambertMaterial({ color: 0x4E2F1B });
var puertaMesh = new THREE.Mesh(puertaGeo, puertaMat);
puertaMesh.position.set(-50, 15, 195);
//scene.add(puertaMesh);

// --- Ventanas ---
var winGeo = new THREE.BoxGeometry(18, 18, 3);
var winMat = new THREE.MeshLambertMaterial({ color: 0x87CEEB });

// izquierda
var win1Mesh = new THREE.Mesh(winGeo, winMat);
win1Mesh.position.set(-80, 28, 195);
//scene.add(win1Mesh);

// derecha
var win2Mesh = new THREE.Mesh(winGeo, winMat);
win2Mesh.position.set(-20, 28, 195);
//scene.add(win2Mesh);

// --- Marcos blancos (nieve) de ventanas ---
var marcoGeo = new THREE.BoxGeometry(22, 22, 2);
var marcoMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });

var marco1 = new THREE.Mesh(marcoGeo, marcoMat);
marco1.position.set(-80, 28, 196.5);
//scene.add(marco1);

var marco2 = new THREE.Mesh(marcoGeo, marcoMat);
marco2.position.set(-20, 28, 196.5);
//scene.add(marco2);

// Grupo
  var casita = new THREE.Group();
  casita.add(paredesMesh,bordeMesh,techoMesh,chimMesh,chimNieveMesh,puertaMesh,win1Mesh,win2Mesh,marco1,marco2);
  casita.position.set(x, y, z);

  return casita;
}