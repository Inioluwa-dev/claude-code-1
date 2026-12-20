const POST_LINK_REGEX =
  /^https:\/\/(x\.com|twitter\.com)\/inioluwa_xyz\/status\/\d+/i;

const linkInput = document.getElementById("link");
const errorEl = document.getElementById("e1");
const okBadge = document.getElementById("ok1");
const continueBtn = document.getElementById("continue-btn");
const followLink = document.getElementById("follow-link");
const doneBtn = document.getElementById("done");

let followed = false;

function showStep(stepNumber) {
  [1, 2, 3].forEach((i) => {
    document.getElementById(`s${i}`).classList.toggle("hidden", i !== stepNumber);
    document.getElementById(`b${i}`).classList.toggle("on", i <= stepNumber);
  });
}

function handleStep1() {
  const value = linkInput.value.trim();

  if (!POST_LINK_REGEX.test(value)) {
    errorEl.textContent = "paste a valid @inioluwa_xyz post link first.";
    return;
  }

  errorEl.textContent = "";
  okBadge.style.display = "block";
  showStep(2);
}

function unlockDoneButton() {
  if (followed) {
    doneBtn.disabled = false;
  }
}

continueBtn.addEventListener("click", handleStep1);

linkInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleStep1();
  }
});

linkInput.addEventListener("input", () => {
  if (errorEl.textContent) {
    errorEl.textContent = "";
  }
});

followLink.addEventListener("click", () => {
  followed = true;
});

window.addEventListener("focus", unlockDoneButton);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    unlockDoneButton();
  }
});

doneBtn.addEventListener("click", () => {
  showStep(3);
});
