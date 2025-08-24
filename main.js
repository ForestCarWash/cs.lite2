// -------------------- CENA --------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xaaaaaa); // fundo cinza claro

// -------------------- CÂMERA --------------------
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 5);
camera.lookAt(0, 1, 0);

// -------------------- RENDER --------------------
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// -------------------- LUZ --------------------
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0x404040, 1.2);
scene.add(ambientLight);

// -------------------- CHÃO --------------------
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({color:0x777777})
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;
scene.add(floor);

// -------------------- CARREGAR MODELO --------------------
const loader = new THREE.GLTFLoader();
loader.load(
  'models/usp-s_200iq.glb', // verifique se o arquivo está correto na pasta /models/
  function(gltf){
    const model = gltf.scene;
    model.position.set(0, 1, 0);  // eleve acima do chão
    model.scale.set(0.5, 0.5, 0.5); // ajuste de escala
    scene.add(model);
    console.log('Modelo carregado com sucesso!');
  },
  undefined,
  function(error){
    console.error('Erro ao carregar modelo:', error);
  }
);

// -------------------- LOOP DE ANIMAÇÃO --------------------
function animate(){
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();
