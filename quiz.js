const ques = [
  {
    Q: "What is CSS?",
    Options: ["Cascading Style Sheet", "JavaScript", "HTML", "Computer Screen"],
    answer: "Cascading Style Sheet",
  },
  {
    Q: "What is programming?",
    Options: [
      "Writing instructions for computers",
      "Playing games",
      "Watching videos",
      "Sending emails",
    ],
    answer: "Writing instructions for computers",
  },
  {
    Q: "Which language is mainly used for web development?",
    Options: ["HTML", "C", "Java", "Python"],
    answer: "HTML",
  },
  {
    Q: "What is the full form of HTML?",
    Options: [
      "Hyper Text Transfer Language",
      "Hyper Text Markup Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    Q: "Which symbol is used for single-line comments in JavaScript?",
    Options: ["<!-- -->", "//", "#", "/**/"],
    answer: "//",
  },
  {
    Q: "Which data type is used to store more than one value in JavaScript?",
    Options: ["String", "Number", "Boolean", "Array"],
    answer: "Array",
  },
  {
    Q: "Which loop is used when the number of iterations is known?",
    Options: ["while loop", "for loop", "do-while loop", "foreach"],
    answer: "for loop",
  },
  {
    Q: "What is the correct way to declare a variable in JavaScript?",
    Options: [
      "variable x = 10;",
      "int x = 10;",
      "let x = 10;",
      "declare x = 10;",
    ],
    answer: "let x = 10;",
  },
  {
    Q: "Which statement is used to make decisions in programming?",
    Options: ["loop", "variable", "function", "if-else"],
    answer: "if-else",
  },
  {
    Q: "Which method removes the last element from an array?",
    Options: ["push()", "shift()", "pop()", "unshift()"],
    answer: "pop()",
  },
];

const question = document.getElementById("ques");
const options = document.querySelectorAll(".box1");
const nextBtn = document.getElementById("nxt");

let index = 0;
let score = 0;

function showQuestion() {
  nextBtn.style.display = "none";

  question.innerText = ques[index].Q;

  options.forEach((box, i) => {
    box.innerText = ques[index].Options[i];
    box.style.background = "";
    box.style.pointerEvents = "auto";
  });
}

options.forEach((box) => {
  box.addEventListener("click", () => {
    let selected = box.innerText;
    let correct = ques[index].answer;

    options.forEach((b) => (b.style.pointerEvents = "none"));

    if (selected === correct) {
      box.style.background = "lightgreen";
      score++;
    } else {
      box.style.background = "lightcoral";
      options.forEach((b) => {
        if (b.innerText === correct) {
          b.style.background = "lightgreen";
        }
      });
    }

    nextBtn.style.display = "block";
  });
});

nextBtn.addEventListener("click", () => {
  index++;

  if (index < ques.length) {
    showQuestion();
  } else {
    let a = prompt("Do You Want to Play It Again?? \n yes/no");
    if (a === "yes") {
      location.reload();
    } else {
      question.innerText = `Your Score: ${score}/${ques.length}🎊
          🎊Thanks for playing..🎊`;
    }

    options.forEach((box) => {
      box.style.display = "none";
    });

    nextBtn.style.display = "none";
  }
});
showQuestion();
