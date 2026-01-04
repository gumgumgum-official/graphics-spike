import * as THREE from "three";
import dat from "dat.gui";

// ------ GUI 컨트롤 적용

export default function Gui() {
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
  camera.position.x = 1;
  camera.position.y = 3;
  camera.position.z = 5;
  scene.add(camera);

  //Light
  //ambientLight - 은은하게 전체적으로 조명 적용해줌
  const ambientLight = new THREE.AmbientLight("white", 0.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1); //두 번째 파라미터는 빛의 강도
  directionalLight.position.x = 1;
  directionalLight.position.z = 2;
  scene.add(directionalLight);

  //AxesHelper (축 생성)
  const axesHelper = new THREE.AxesHelper(3);
  scene.add(axesHelper);

  //GridHelper (그리드 생성)
  const gridHelper = new THREE.GridHelper(5);
  scene.add(gridHelper);

  //Mesh
  const geometory = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({});
  //MeshBasicMaterial는 빛에 반응을 한하는 애임, light가 있든 없든 확인 불가
  const mesh = new THREE.Mesh(geometory, material);
  scene.add(mesh);

  camera.lookAt(mesh.position);

  //dat GUI
  const gui = new dat.GUI();
  gui.add(mesh.position, "y", -5, 5, 0.1).name("큐브 Y");
  gui.add(camera.position, "x", -10, 10, 0.01).name("카메라 X");

  //그리기
  const clock = new THREE.Clock();

  function draw() {
    const time = clock.getElapsedTime();

    // 각도는 Radian을 사용
    // mesh.rotation.y += 0.1;
    // mesh.rotation.y += THREE.MathUtils.degToRad(1); //=1도, 각도를 라디안으로 변환해주는 메서드
    mesh.rotation.y = time;
    // mesh.rotation.y = 2 * time; //빠르게는 이렇게
    /* 곱하기를 해줌으로써 성능 보정 -> 기기마다 성능이 다르니 같은 속도로 돌아갈 수 있도록 해주는 방법 */

    renderer.render(scene, camera);

    window.requestAnimationFrame(draw);
  }

  //gsap
  // gsap.to(mesh.position, {
  //   duration: 1,
  //   y: 2,
  // });

  function setSize() {
    //카메라
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.render(scene, camera);
  }

  //이벤트
  window.addEventListener("resize", setSize);

  draw();
}
