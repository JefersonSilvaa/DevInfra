import { terminalLines } from "../data/profile.js";

const terminal = document.querySelector("#terminal-lines");

function renderTerminal() {
  if (!terminal) return;

  terminalLines.forEach((line, index) => {
    const row = document.createElement("div");
    row.className = "terminal-line";

    const number = document.createElement("span");
    number.className = "line-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const content = document.createElement("span");
    content.className = "line-value";

    const prompt = document.createElement("span");
    prompt.className = "line-prompt";
    prompt.textContent = `${line.prompt} `;
    content.append(prompt);

    if (line.label) {
      const label = document.createElement("strong");
      label.textContent = `${line.label} `;
      content.append(label);
    }

    content.append(document.createTextNode(line.text));
    row.append(number, content);
    terminal.append(row);
  });
}

renderTerminal();
