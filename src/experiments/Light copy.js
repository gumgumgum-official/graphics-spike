import * as THREE from "three";

// ------ 브라우저 창 사이즈 변경에 대응하기 (반응형, 빔프 <-> 컴퓨터 화면 교체시 사용)

export default function Light() {
  //renderer 세팅
  const canvas = document.querySelector("#three-canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  // console.log(window.devicePixelRatio); //해당 기기의 픽셀 비율을 숫자로 나타남
  renderer.setPixelRatio(window.devicePixelRatio > 1 ? 2 : 1); //고해상도 적용을 위해서 설정해주어야 함.

  //Scene 세팅
  const scene = new THREE.Scene();

  //Camera, Perspective Camera(원근 카메라)
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight, //종횡비(aspectt)
    0.1, //보통 0.1정도 함
    1000
  );
  camera.position.x = 2;
  camera.position.y = 2;
  camera.position.z = 5;
  scene.add(camera);

  const light = new THREE.DirectionalLight(0xffffff, 1); //두 번째 파라미터는 빛의 강도
  light.position.x = 1;
  light.position.z = 2;
  scene.add(light);

  //Mesh
  const geometory = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({});
  //MeshBasicMaterial는 빛에 반응을 한하는 애임, light가 있든 없든 확인 불가
  const mesh = new THREE.Mesh(geometory, material);

  scene.add(mesh);

  //그리기
  renderer.render(scene, camera);

  function setSize() {
    //카메라
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.render(scene, camera);
  }

  //이벤트
  window.addEventListener("resize", setSize);
}
