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
