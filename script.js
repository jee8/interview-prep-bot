const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");

function addMessage(text, sender = "bot") {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  addMessage("Thinking...", "bot");

  try {
    const response = await fetch("https://roajezgui3.execute-api.ap-south-1.amazonaws.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: text }),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    const thinkingMsg = chatBox.querySelector(".message.bot:last-child");
    thinkingMsg.innerText = data.response;

  } catch (error) {
    const thinkingMsg = chatBox.querySelector(".message.bot:last-child");
    thinkingMsg.innerText = "Error: Could not get a response.";
    console.error("Fetch error:", error);
  }
});
