
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Display messages
function addMessage(message, className) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", className);
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    return messageDiv;
}

// Send question to Gemini
async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    userInput.value = "";
    sendBtn.disabled = true;

    const loadingMessage = addMessage("Thinking...", "bot");

    try {

        const response = await fetch("/api/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        loadingMessage.textContent = data.reply || "No response received.";

    } catch (error) {

        loadingMessage.textContent = error.message;

    }

    sendBtn.disabled = false;
}

// Button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

/*
1. getElementById()

It selects an HTML element using its ID.

Example:
document.getElementById("user-input");


It selects the input box from HTML.

2. addEventListener()

It waits for an event such as a button click.
sendBtn.addEventListener("click", sendMessage);


When the user clicks Send, the sendMessage() function runs.

3. createElement()

It creates a new HTML element dynamically.

4. appendChild()

It adds the newly created message to the chat window.*/