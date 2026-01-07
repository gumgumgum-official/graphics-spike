## 파일 설명

notes.md: 새로 배운 용어/개념/키워드 + 짧은 정의 + 프롬프트 작성 시 꿀팁 작성 파일

---

## 파일 설정

1. 패키지 설치
   터미널에 아래 내용을 붙여 넣고 엔터를 누르세요.

---

`npm i -D vite`

`npm i three`

2. 개발용 서버 구동
   터미널에 아래 내용을 붙여 넣고 엔터를 누르세요.

---

'npm start'

3. 빌드(배포용 파일 생성)
   터미널에 아래 내용을 붙여 넣고 엔터를 누르세요.

---

'npm run build'

(!)
npm start 또는 npm run build 실행 시 에러가 난다면 Node.js를 LTS 버전(장기 지원 버전)으로 설치 후 다시 시도해 보세요.
터미널에 아래 내용을 붙여 넣고 엔터를 누르면 설치할 수 있어요.
`n lts`

## three.js 기본 장면 구성요소

### Scene

![장면 구성요소](.\public\assets\image_1_basic_scene.png)

> renderer가 화면을 그려주는 역할

### near/ far

![카메라 near far 개념](.\public\assets\image_2_near_far.png)

> near와 far 사이에 있고 fov(시야각) 사이에 있어야 보임

### Camera

![카메라 뷰](.\public\assets\image_3_camera.png)
![카메라 뷰 비교](.\public\assets\image_3_1_camera_detail.png)

> Perspective Camera(원근 카메라) vs Orthograpthic Camera(직교 카메라)

![Orthograpthic Camera](.\public\assets\image_3_2_Orthograpthic.png)

> Orthograpthic Camera, 빔 프로젝트 화면 구현 시에 사용하면 좋을 듯 함

#### OrbitControls (화면 드래그로 회전 시키기)

OrbitControls는 Three.js의 카메라 컨트롤러

```
const controls = new OrbitControls(camera, renderer.domElement);
```

OrbitControls가 하는 일

1. 마우스 왼쪽 버튼 드래그 → 카메라가 장면 중심을 기준으로 회전 (orbit)
2. 마우스 휠 → 줌 인/아웃
3. 마우스 오른쪽 버튼 드래그 → 카메라 패닝 (평행 이동)

### Share

![렌더러](./image_4_share.png)

## three.js에서 숫자, 거리 개념

three.js에서 거리는 우리가 만드는게 뭐냐에 따라 상상으로 넣어야 함

```
// 예시
camera.position.x = 1;
camera.position.y = 2;
/* 미터로 가정해서, 거리에 대한 기준을 우리가 세워야 함!*/
```

## 고해상도 표현

three.js에서 고해상도로 표현해줄 때 쓰는 메서드 (setPixelRatio)

## 개발 도구들

### AxesHelper, GridHelper

AxesHelper: 축 설정
GridHelper: 그리드 설정 도구

```
  //AxesHelper (축 생성)
  const axesHelper = new THREE.AxesHelper(3);
  scene.add(axesHelper);

  //GridHelper (그리드 생성)
  const gridHelper = new THREE.GridHelper(5);
  scene.add(gridHelper);
```

### GUI 컨트롤

Three.js 개발 중, 카메라 위치나 객체 회전 같은 속성 값을 코드 수정 없이 쉽게 변경하며 테스트할 수 있음

```
npm i dat.gui
```

```
  // mesh의 위치 y를 -5에서 5 범위까지 0.1 만큼 움직일 수 있도록 설정
  const gui = new dat.GUI();
  gui.add(mesh.position, "y", -5, 5, 0.1).name('y 위치');
  gui.add(camera.position, "x", -10, 10, 0.01).name("카메라 X");

```

## 그림자

> ContactMaterial.js 참고

빛에도, 바닥에도, 물체, 렌더러에도 다 shadow 설정 true 해주어야 함
나머지는 castShodw지만 바닥은 receiveShadow

```
directionalLight.castShadow = true; //빛 그림자 설정
floorMesh.receiveShadow = true; //그림자 받는 애(바닥)도 그림자 설정
sphereMesh.castShadow = true; //물체 설정

//렌더러 설정 중요! (이거 해야지 최종적으로 그림자가 나타남)
renderer.shadowMap.enabled = true; // 그림자 설정할 때 렌더러에서도 설정해야함
renderer.shadowMap.type = THREE.PCFShadowMap; //그림자 좀 더 부드럽게 하는 설정
```
