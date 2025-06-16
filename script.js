const textEl = document.getElementById("text");
const startBtn = document.getElementById("startBtn");
const audio = document.getElementById("bg-music");

const glitchSound = new Audio("glitch.mp3");

const messages = [
  "you don't exist.",
  "wired is watching.",
  "everyone is connected.",
  "you are not real.",
  "hello, lain.",
  "reality is broken.",
  "i am god.",
  "this world is an illusion.",
  "do you even know yourself?",
  "trust no system."
];

let index = 0;

function typeMessage(msg, callback) {
  const container = document.createElement("div");
  textEl.appendChild(container);
  let charIndex = 0;

  function typeChar() {
    if (charIndex < msg.length) {
      container.textContent += msg.charAt(charIndex);
      charIndex++;
      setTimeout(typeChar, 50);
    } else {
      glitchSound.play();
      if (callback) callback();
    }
  }

  typeChar();
}

function showMessage() {
  if (index < messages.length) {
    typeMessage(messages[index], () => {
      index++;
      setTimeout(showMessage, 1000);
    });
  } else {
    enableCommandInput();
  }
}

function handleCommand(cmd) {
  const response = document.createElement("div");
  response.className = "command-response";
  switch (cmd) {
    case "help":
      response.textContent = "Available commands:\n- help: Show this help message\n- whoami: Check your identity\n- connect: Connect to the Wired\n- trust: Trust the system\n- disconnect: Try to disconnect\n- clear: Clear the terminal";
      break;
    case "whoami":
      response.textContent = "you are just data in the Wired.";
      break;
    case "connect":
      response.textContent = "connecting to lain...\nconnection established.";
      break;
    case "trust":
      response.textContent = "she is watching. always watching.";
      break;
    case "disconnect":
      response.textContent = "you can't disconnect from the Wired.";
      break;
    case "clear":
      textEl.innerHTML = "";
      return;
    default:
      response.textContent = "unknown command. type 'help' for available commands.";
  }
  textEl.appendChild(response);
  glitchSound.play();
}

function enableCommandInput() {
  const input = document.createElement("input");
  input.type = "text";
  input.className = "cmd-input";
  input.placeholder = "enter command...";
  textEl.appendChild(input);
  input.focus();

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleCommand(input.value.toLowerCase());
      input.value = "";
    }
  });
}

startBtn.addEventListener("click", () => {
  audio.play();
  startBtn.style.display = "none";
  showMessage();
});

function showLog(content) {
  const logOut = document.getElementById("logOutput");
  logOut.innerText = content;
  glitchSound.play();
}
