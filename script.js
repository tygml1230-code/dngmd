
// 게임에 필요한 요소 가져오기
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const hitsText = document.getElementById("hits");

const gameArea = document.getElementById("game-area");
const target = document.getElementById("target");
const message = document.getElementById("message");

const startBtn = document.getElementById("start-btn");
const result = document.getElementById("result");

// 게임 점수와 시간
let score = 0;
let hits = 0;
let timeLeft = 30;

// 게임 진행 상태
let playing = false;

// 시간을 세는 장치
let timer = null;

// 과녁을 움직이는 장치
let moveTimer = null;

// 게임 시작하기
function startGame() {

  // 이미 게임 중이면 다시 시작하지 않아요
  if (playing) return;

  // 점수 초기화
  score = 0;
  hits = 0;
  timeLeft = 30;

  // 화면 숫자 바꾸기
  scoreText.textContent = score;
  hitsText.textContent = hits;
  timeText.textContent = timeLeft;

  // 게임 시작 상태
  playing = true;

  // 안내 문구 숨기기
  message.style.display = "none";

  // 과녁 보여주기
  target.style.display = "block";

  // 버튼 글자 바꾸기
  startBtn.textContent = "게임 진행 중...";

  // 결과 문구 지우기
  result.textContent = "";

  // 과녁 처음 위치 정하기
  moveTarget();

  // 1초마다 시간 줄이기
  timer = setInterval(() => {

    timeLeft--;

    timeText.textContent = timeLeft;

    // 시간이 다 되면 게임 종료
    if (timeLeft <= 0) {
      endGame();
    }

  }, 1000);

  // 일정한 시간마다 과녁 움직이기
  moveTimer = setInterval(() => {
    moveTarget();
  }, 900);
}

// 과녁을 랜덤한 위치로 이동하기
function moveTarget() {

  if (!playing) return;

  // 게임 화면 크기 알아내기
  const areaWidth = gameArea.clientWidth;
  const areaHeight = gameArea.clientHeight;

  // 과녁이 화면 밖으로 나가지 않게 하기
  const maxX = areaWidth - 65;
  const maxY = areaHeight - 65;

  // 새로운 위치 정하기
  const randomX = Math.random() * maxX + 32;
  const randomY = Math.random() * maxY + 32;

  // 과녁 위치 바꾸기
  target.style.left = randomX + "px";
  target.style.top = randomY + "px";
}

// 과녁을 눌렀을 때
function hitTarget(event) {

  // 게임 중이 아니면 아무것도 하지 않아요
  if (!playing) return;

  // 화면이 움직이거나 선택되는 것을 막아요
  event.preventDefault();

  // 점수 올리기
  score += 10;

  // 명중 횟수 올리기
  hits++;

  // 화면에 점수 표시
  scoreText.textContent = score;
  hitsText.textContent = hits;

  // 과녁을 맞힐 때마다 위치 변경
  moveTarget();

  // 맞혔다는 효과
  target.style.animation = "none";

  // 애니메이션 다시 시작
  void target.offsetWidth;
  target.style.animation = "appear 0.2s ease";
}

// 게임 종료하기
function endGame() {

  // 게임 멈추기
  playing = false;

  // 시간 장치 멈추기
  clearInterval(timer);

  // 과녁 이동 멈추기
  clearInterval(moveTimer);

  // 과녁 숨기기
  target.style.display = "none";

  // 안내 문구 보여주기
  message.style.display = "block";
  message.textContent = "게임 종료! 🎉";

  // 버튼 다시 활성화
  startBtn.textContent = "다시 도전하기";

  // 최종 점수 보여주기
  result.textContent =
    "최종 점수: " + score + "점! " +
    "과녁을 " + hits + "번 맞혔어요!";
}

// 과녁 클릭 또는 터치
target.addEventListener("pointerdown", hitTarget);

// 시작 버튼 클릭
startBtn.addEventListener("click", startGame);
z
