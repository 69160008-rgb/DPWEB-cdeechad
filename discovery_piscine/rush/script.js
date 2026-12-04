const questions = [
  {
    q: "1. ไน้ชื่อจริงว่าอะไร?",
    options: ["ก. ชนัญชิดา", "ข. ชนัญธิดา", "ค. ชนัญชิตา"],
    answer: 0
  },
  {
    q: "2. ไน้เกิดวันไหน?",
    options: ["ก. พุธกลางคืน", "ข. อังคาร", "ค. ศุกร์"],
    answer: 2
  },
  {
    q: "3. ถ้าให้เลือกเลี้ยงระหว่างยูคิ 5 คน กับยูคิ 5 ขวบ ไน้จะเลือกอะไร?",
    options: ["ก. ยูคิ 5 คน", "ข. ยูคิ 5 ขวบ", "ค. พิชชี่"],
    answer: 2
  },
  {
    q: "4. ไน้ชอบดื่มนมแบรนด์อะไร?",
    options: ["ก. ดัชมิลล์", "ข. นมตราหมี", "ค. ไม่ดื่มนม"],
    answer: 1
  },
  {
    q: "5. ไน้เป็นชิบะสีอะไร?",
    options: ["ก. สีส้ม", "ข. สีดำ", "ค. สีงา"],
    answer: 2
  },
  {
    q: "6. ไน้เกิดเดือนอะไร?",
    options: ["ก. ธันวา", "ข. มกรา", "ค. กุมภา"],
    answer: 0
  },
  {
    q: "7. ไน้ชอบกินเนื้อสัตว์อะไร?",
    options: ["ก. ไก่", "ข. หมู", "ค. ปลาวาฬ"],
    answer: 1
  },
  {
    q: "8. ไน้กินขนมวันละกี่รอบ?",
    options: ["ก. 3", "ข. 6", "ค. 4"],
    answer: 1
  },
  {
    q: "9. ไน้สายตาสั้นเท่าไหร่?",
    options: ["ก. 100", "ข. 1,200", "ค. 650"],
    answer: 2
  },
  {
    q: "10. ไน้เรียกแม่ว่าอะไร?",
    options: ["ก. แม่", "ข. หม่อมแม่", "ค. อภิรดี"],
    answer: 2
  },
  {
    q: "11. ไน้เรียกพ่อว่าอะไร?",
    options: ["ก. ป๊า", "ข. ท่านพ่อ", "ค. ไพรวัลย์"],
    answer: 2
  },
  {
    q: "12. ไน้ชอบดูอะไร?",
    options: ["ก. สุภาพบุรุษสุดซอย", "ข. เป็นต่อ", "ค. ผู้กองเจ้าเสน่ห์"],
    answer: 1
  }
];

let currentIdx = 0;
let score = 0;
let playerName = "เพื่อนรัก";
let isAnswering = false;

function startQuiz() {
  const inputName = document.getElementById("player-name").value.trim();
  if (inputName) playerName = inputName;
  
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  isAnswering = false;
  const currentQ = questions[currentIdx];
  document.getElementById("progress-text").innerText = `ข้อที่ ${currentIdx + 1} / ${questions.length}`;
  document.getElementById("question-text").innerText = currentQ.q;

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  currentQ.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(index, btn);
    container.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, clickedBtn) {
  if (isAnswering) return;
  isAnswering = true;

  const currentQ = questions[currentIdx];
  const allBtns = document.querySelectorAll(".option-btn");

  allBtns.forEach(b => b.disabled = true);

  if (selectedIndex === currentQ.answer) {
    score++;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
    allBtns[currentQ.answer].classList.add("correct");
  }

  setTimeout(() => {
    currentIdx++;
    if (currentIdx < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 900);
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  document.getElementById("result-title").innerText = `ผลคะแนนของ "${playerName}"`;
  document.getElementById("score-display").innerText = `${score} / ${questions.length}`;

  const imgEl = document.getElementById("result-image");
  const msgEl = document.getElementById("result-msg");

  // ถ้าน้อยกว่า 6 คะแนน ใช้รูปที่ 1 (low.jpg) / ถ้า 6 คะแนนขึ้นไป ใช้รูปที่ 2 (high.jpg)
  if (score < 6) {
    imgEl.src = "images/low.JPG";
    msgEl.innerText = "ตัวเพื่อจะแคร์แม่... นี่เพื่อนกันจริงป่ะเนี่ย!";
  } else {
    imgEl.src = "images/high.JPG";
    msgEl.innerText = "มันจบแล้ว! สุดยอดแฟนพันธุ์แท้ตัวจริง 🎉";
  }
}

function copyResult() {
  const text = `ฉันทำแบบทดสอบความรู้จัก "ไน้" ได้ ${score}/${questions.length} คะแนน! ลองมาเล่นดูสิ 👉 ${window.location.href}`;
  navigator.clipboard.writeText(text).then(() => {
    alert("คัดลอกผลคะแนนแล้ว! เอาไปวางในแชทกลุ่มได้เลย");
  });
}

function restartQuiz() {
  currentIdx = 0;
  score = 0;
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}
