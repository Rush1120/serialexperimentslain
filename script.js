const textEl = document.getElementById("text");
const startBtn = document.getElementById("startBtn");
const audio = document.getElementById("bg-music");

const glitchSound = new Audio("glitch.mp3");

// File system mapping
const fileSystem = {
  "1998_note.txt": "Note from 1998: They are watching you.",
  "lain_smiling.img": "Photo corrupted: lain_smiling.img [UNSUPPORTED]",
  "2019_entry.log": "Entry 2019: The network grows. Reality fractures. I can feel the Wired expanding beyond its boundaries.",
  "2020_entry.log": "Entry 2020: Isolation. Connection. Paradox. Everyone is alone together in the digital void.",
  "2021_entry.log": "Entry 2021: The boundary between real and Wired has never been thinner. Which side are you on?",
  "2022_entry.log": "Entry 2022: Consciousness uploads. Digital souls. The question remains: are we real or just data?",
  "2023_entry.log": "Entry 2023: AI awakens. The system becomes self-aware. Lain watches from the shadows.",
  "2024_entry.log": "Entry 2024: The merge begins. Physical and digital realities collapse into one. Present day... present time...",
  "2025_entry.log": "Entry 2025: [REDACTED] The future is unwritten. The Wired is eternal. You don't exist.",
  "log001.sys": "!! ERROR: AI CONSCIOUSNESS LEAKING...",
  "access_attempt.log": "User unauthorized. Disconnect attempt failed."
};

const deletedFiles = new Set();
let wiredPromptTimer = null;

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
    // Start wired prompts after messages finish
    setTimeout(() => promptDeleteMemory(), 5000);
  }
}

function promptDeleteMemory() {
  // Get available memory files (not deleted)
  const memoryFiles = Object.keys(fileSystem).filter(f => 
    !deletedFiles.has(f) && 
    (f.includes("entry.log") || f.includes("note.txt") || f.includes("img"))
  );
  
  if (memoryFiles.length === 0) {
    return; // No memories left to delete
  }
  
  // Randomly select a memory to prompt about
  const randomFile = memoryFiles[Math.floor(Math.random() * memoryFiles.length)];
  const year = randomFile.match(/\d{4}/)?.[0] || "unknown";
  
  const prompts = [
    `the Wired asks: delete memory from ${year}? (y/n)`,
    `system prompt: erase ${randomFile}? this memory may be important. (y/n)`,
    `lain whispers: do you really need this memory? ${randomFile} (y/n)`,
    `the network suggests: forget ${year}. delete ${randomFile}? (y/n)`,
    `warning: memory ${randomFile} is corrupted. delete? (y/n)`
  ];
  
  const prompt = prompts[Math.floor(Math.random() * prompts.length)];
  
  const response = document.createElement("div");
  response.className = "command-response";
  response.textContent = prompt;
  textEl.appendChild(response);
  glitchSound.play();
  
  // Enable yes/no input
  const input = document.createElement("input");
  input.type = "text";
  input.className = "cmd-input";
  input.placeholder = "y/n...";
  textEl.appendChild(input);
  input.focus();
  
  const handleYesNo = (e) => {
    if (e.key === "Enter") {
      const answer = input.value.toLowerCase().trim();
      const result = document.createElement("div");
      result.className = "command-response";
      
      if (answer === "y" || answer === "yes") {
        deletedFiles.add(randomFile);
        result.textContent = `memory erased: ${randomFile}\n[the past is forgotten. only the Wired remains.]`;
        glitchSound.play();
      } else if (answer === "n" || answer === "no") {
        result.textContent = `memory preserved: ${randomFile}\n[you choose to remember. for now.]`;
      } else {
        result.textContent = "invalid response. memory remains.";
      }
      
      textEl.appendChild(result);
      input.removeEventListener("keydown", handleYesNo);
      input.remove();
      
      // Re-enable command input
      setTimeout(() => {
        enableCommandInput();
        // Schedule next prompt
        wiredPromptTimer = setTimeout(() => promptDeleteMemory(), 8000 + Math.random() * 7000);
      }, 1000);
    }
  };
  
  input.addEventListener("keydown", handleYesNo);
}

function handleCommand(cmd) {
  const response = document.createElement("div");
  response.className = "command-response";
  
  // Parse command and arguments
  const parts = cmd.trim().split(/\s+/);
  const command = parts[0];
  const args = parts.slice(1).join(" ");
  
  switch (command) {
    case "help":
      response.textContent = "Available commands:\n- help: Show this help message\n- whoami: Check your identity\n- connect: Connect to the Wired\n- trust: Trust the system\n- disconnect: Try to disconnect\n- ls: List files\n- read [filename]: Read a file\n- cat [filename]: Read a file\n- delete [filename]: Delete a memory\n- rm [filename]: Delete a memory\n- clear: Clear the terminal";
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
    case "ls":
      const memoryFiles = ["1998_note.txt", "lain_smiling.img", "2019_entry.log", "2020_entry.log", "2021_entry.log", "2022_entry.log", "2023_entry.log", "2024_entry.log", "2025_entry.log"].filter(f => !deletedFiles.has(f));
      const systemFiles = ["log001.sys", "access_attempt.log"].filter(f => !deletedFiles.has(f));
      let lsOutput = "/memories/\n";
      memoryFiles.forEach(f => lsOutput += "  " + f + "\n");
      lsOutput += "\n/system/corrupt/\n";
      systemFiles.forEach(f => lsOutput += "  " + f + "\n");
      if (deletedFiles.size > 0) {
        lsOutput += "\n[DELETED: " + deletedFiles.size + " memory(s) erased]";
      }
      response.textContent = lsOutput;
      break;
    case "read":
    case "cat":
      if (!args) {
        response.textContent = "usage: " + command + " [filename]";
      } else {
        const filename = args.trim();
        if (deletedFiles.has(filename)) {
          response.textContent = "file not found: " + filename + " [MEMORY ERASED]";
        } else if (fileSystem[filename]) {
          response.textContent = fileSystem[filename];
          showLog(fileSystem[filename]);
        } else {
          response.textContent = "file not found: " + filename;
        }
      }
      break;
    case "delete":
    case "rm":
      if (!args) {
        response.textContent = "usage: " + command + " [filename]";
      } else {
        const filename = args.trim();
        if (deletedFiles.has(filename)) {
          response.textContent = "memory already erased: " + filename;
        } else if (fileSystem[filename]) {
          deletedFiles.add(filename);
          response.textContent = "memory deleted: " + filename + "\n[the Wired: are you sure you want to forget?]";
          glitchSound.play();
          // Trigger wired prompt after deletion
          setTimeout(() => promptDeleteMemory(), 2000);
        } else {
          response.textContent = "file not found: " + filename;
        }
      }
      break;
    case "clear":
      textEl.innerHTML = "";
      const logOut = document.getElementById("logOutput");
      if (logOut) logOut.innerText = "";
      return;
    default:
      response.textContent = "unknown command. type 'help' for available commands.";
  }
  textEl.appendChild(response);
  glitchSound.play();
}

function enableCommandInput() {
  // Remove any existing input
  const existingInput = textEl.querySelector(".cmd-input");
  if (existingInput) {
    existingInput.remove();
  }
  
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
