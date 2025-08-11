/* OPEN BOX FAQ */

document.querySelectorAll(".card-faq").forEach((cardFaq) => {
  cardFaq.addEventListener("click", (e) => {
    const cardFaqAnswer = e.currentTarget.querySelector(".text-answer-faq");
    const cardFaqAnswerD = window.getComputedStyle(cardFaqAnswer).display;
    const cardFaqQuestion = e.currentTarget.querySelector(".text-question-faq");

    if (cardFaqAnswerD === "none") {
      cardFaq.style.backgroundColor = "var(--color-primary";
      cardFaqAnswer.style.display = "block";
      cardFaqQuestion.style.color = "white";
    } else if (cardFaqAnswerD === "block") {
      cardFaq.style.backgroundColor = "white";
      cardFaqAnswer.style.display = "none";
      cardFaqQuestion.style.color = "var(--color-light-grey)";
    }
  });
});

console.log("cards JS");
