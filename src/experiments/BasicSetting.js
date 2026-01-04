import * as THREE from "three";

// ------ 기본 세팅
export default function BasicSetting() {
  //renderer 세팅
  const canvas = document.querySelector("#three-canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true, //안티엘리어싱 (계단현상 없애기), 근데 성능은 좀 떨어짐(엄청은 아니지만..)
  });
  renderer.setSize(window.innerWidth, window.innerHeight);

  //Scene 세팅
  const scene = new THREE.Scene();

  //Camera
  /*Perspective Camera(원근 카메라)*/
  // const camera = new THREE.PerspectiveCamera(
  //   75,
  //   window.innerWidth / window.innerHeight, //종횡비(aspectt)
  //   0.1, //보통 0.1정도 함
  //   1000
  // );
  // //카메라 위치 설정
  // camera.position.x = 1;
  // camera.position.y = 2;
  // camera.position.z = 5; //카메라 뒤로 빼기 기본 0,0
  // scene.add(camera);

  /*orthographic Camera(직교 카메라)
렌더링된 이미지에서 객체의 크기는 카메라와의 거리와 관계없이 일정하게 유지됩니다.*/
  const camera = new THREE.OrthographicCamera(
    -(window.innerWidth / window.innerHeight),
    window.innerWidth / window.innerHeight,
    1,
    -1,
    0.1,
    1000
  );
  camera.position.x = 1;
  camera.position.y = 2;
  camera.position.z = 5; //orthographic에서 비율을 건드릴려면 z가 아닌 zoom을 만져야 함!
  camera.lookAt(0, 0, 0); //카메라가 정의된 x,y,z를 바라봄
  camera.zoom = 0.5;
  camera.updateProjectionMatrix(); //카메라 렌더에 관한 속성(ex. zoom)을 바꿨으면 이걸 불러와야지 반영이 됨
  scene.add(camera);

  //Mesh
  const geometory = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshBasicMaterial({});
  const mesh = new THREE.Mesh(geometory, material);

  scene.add(mesh);

  //그리기 (renderer가 렌더를 해줘야만 우리 눈에 보임)
  renderer.render(scene, camera);
}
