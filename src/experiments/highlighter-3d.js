// ============================================
// 형광펜 스타일 3D 변환
// 도넛 형태 (속은 비어있고 선만 굵게)
// ============================================

// Canvas 설정
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// 그리기 설정
ctx.strokeStyle = "#333";
ctx.lineWidth = 3;
ctx.lineCap = "round";
ctx.lineJoin = "round";

// ============================================
// 손글씨 좌표 저장
// ============================================
let isDrawing = false;
let currentStroke = [];
let allStrokes = [];

// 마우스 이벤트
canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);

// 터치 이벤트
canvas.addEventListener("touchstart", handleTouch);
canvas.addEventListener("touchmove", handleTouch);
canvas.addEventListener("touchend", stopDrawing);

function startDrawing(e) {
  isDrawing = true;
  currentStroke = [];

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  currentStroke.push({ x, y });
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function draw(e) {
  if (!isDrawing) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  currentStroke.push({ x, y });
  ctx.lineTo(x, y);
  ctx.stroke();
}

function stopDrawing() {
  if (!isDrawing) return;

  isDrawing = false;
  if (currentStroke.length > 0) {
    allStrokes.push([...currentStroke]);
  }
  currentStroke = [];
}

function handleTouch(e) {
  e.preventDefault();
  const touch = e.touches[0];

  if (e.type === "touchstart") {
    startDrawing({
      clientX: touch.clientX,
      clientY: touch.clientY,
    });
  } else if (e.type === "touchmove") {
    draw({
      clientX: touch.clientX,
      clientY: touch.clientY,
    });
  }
}

// ============================================
// 지우기 버튼
// ============================================
document.getElementById("clearBtn").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  allStrokes = [];

  if (currentMesh) {
    currentMesh.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
    scene.remove(currentMesh);
    currentMesh = null;
  }
});

// ============================================
// Three.js 설정
// ============================================
const threeContainer = document.getElementById("threeCanvas");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
camera.position.z = 300;

const renderer = new THREE.WebGLRenderer({ antialias: true });
threeContainer.appendChild(renderer.domElement);

function resizeRenderer() {
  const rect = threeContainer.getBoundingClientRect();
  renderer.setSize(rect.width, rect.height);
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
}
resizeRenderer();
window.addEventListener("resize", resizeRenderer);

// 조명
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0x404040, 2);
scene.add(ambientLight);

let currentMesh = null;

// ============================================
// 형광펜 스타일 3D 생성 (도넛 형태!)
// ============================================
document.getElementById("convertBtn").addEventListener("click", () => {
  if (allStrokes.length === 0) {
    alert("먼저 글씨를 써주세요! ✍️");
    return;
  }

  // 기존 mesh 제거
  if (currentMesh) {
    currentMesh.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
    scene.remove(currentMesh);
  }

  const group = new THREE.Group();

  // strokes 받아서 → 3D로 변환!!
  allStrokes.forEach((stroke) => {
    if (stroke.length < 2) return;

    // 좌표를 Vector3로 변환 (중앙 정렬)
    const points = stroke.map(
      (point) =>
        new THREE.Vector3(
          point.x - canvas.width / 2,
          -(point.y - canvas.height / 2),
          0
        )
    );

    // 부드러운 곡선 생성
    const curve = new THREE.CatmullRomCurve3(points);

    // ⭐ 핵심: TubeGeometry로 형광펜 두께의 원통 생성
    const tubeGeometry = new THREE.TubeGeometry(
      curve,
      100, // 세그먼트 (부드러움)
      10, // 반지름 (형광펜 굵기) ← 이 값을 조정하면 굵기 변경!
      8, // 원형 단면 세그먼트
      false // 열린 원통 (양 끝이 열려있음)
    );

    // 형광펜 느낌의 Material
    const material = new THREE.MeshPhongMaterial({
      color: 0xff6b9d, // 핑크 형광색
      shininess: 100,
      specular: 0xffffff,
      emissive: 0xff1493, // 빛나는 효과
      emissiveIntensity: 0.3,
      side: THREE.DoubleSide, // 양면 렌더링 (안쪽도 보이게)
    });

    const mesh = new THREE.Mesh(tubeGeometry, material);
    group.add(mesh);
  });

  currentMesh = group;
  scene.add(currentMesh);

  console.log("✅ 형광펜 3D 변환 완료!");
  console.log(`📊 총 ${allStrokes.length}개의 획이 변환되었습니다.`);
  console.log("🖍️ 도넛 형태로 속은 비어있고 선만 굵게 표시됩니다!");
});

// ============================================
// 애니메이션 루프
// ============================================
function animate() {
  requestAnimationFrame(animate);

  renderer.render(scene, camera);
}

animate();

console.log("🖍️ 형광펜 스타일 3D 변환기 준비 완료!");
console.log("💡 동그라미를 그려보세요. 도넛 모양으로 나타납니다!");
