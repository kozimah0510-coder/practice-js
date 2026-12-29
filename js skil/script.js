let count = 0;

const resultText = document.querySelector("#result");
const plusBtn = document.querySelector("#pulas");
const minusBtn = document.querySelector("#mainas");
const resetBtn = document.querySelector("#reset");

function checkColor(){
if (count>=10) {
    resultText.style.color = "red";
}
else{
    resultText.style.color = "black";
}
}
plusBtn.addEventListener("click", () => {
  count = count + 1;
  resultText.textContent = count;
  checkColor();
});
minusBtn.addEventListener("click", () => {
  count = count - 1;
  resultText.textContent = count;
  checkColor();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  resultText.textContent = count;
});
