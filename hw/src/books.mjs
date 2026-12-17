import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import bookBytes from '../assets/books.glb';

export function showBooks(container) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
  catch { container.textContent = 'Для просмотра модели включите WebGL в браузере.'; return () => {}; }
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff,0xabbaca,2.4));
  const lamp = new THREE.DirectionalLight(0xffffff,2);
  lamp.position.set(3,6,4); scene.add(lamp);
  const camera = new THREE.PerspectiveCamera(35,1,.1,80);
  camera.position.set(3,2.7,4);
  container.append(renderer.domElement);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.target.set(0,.45,0);controls.enablePan=false;controls.minDistance=3;controls.maxDistance=9;controls.update();
  let active=true;
  const draw=()=>renderer.render(scene,camera);
  controls.addEventListener('change',draw);
  const resize=new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=container;
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();draw();
  });
  resize.observe(container);
  function release(group) {
    group.traverse(object=>{object.geometry?.dispose();object.material?.dispose();});
  }
  new GLTFLoader().parse(bookBytes.slice().buffer,'',gltf=>{
    if (!active) {release(gltf.scene);return;}
    scene.add(gltf.scene);draw();
  },()=>{if(active)container.textContent='Ошибка чтения модели';});
  return ()=>{active=false;resize.disconnect();controls.dispose();release(scene);renderer.dispose();renderer.forceContextLoss();};
}
