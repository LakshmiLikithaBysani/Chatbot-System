function sendMessage() {

    // Get input and chat box
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    // Get user's message
    const message = input.value.trim();

    // If input is empty
    if (message === "") {
        return;
    }

    // Create user message
    const userMessage = document.createElement("div");

    userMessage.className = "user-message";

    userMessage.textContent = message;

    chatBox.appendChild(userMessage);


    // Create bot message
    const botMessage = document.createElement("div");

    botMessage.className = "bot-message";


    // Convert message to lowercase
    const text = message.toLowerCase();


    // Bot responses
    if (text.includes("hello") || text.includes("hi")) {

        botMessage.textContent = "Hello! 👋 Nice to meet you.";

    }

    else if (text.includes("how are you")) {

        botMessage.textContent = "I am fine! 😊 How can I help you?";

    }

    else if (text.includes("name")) {

        botMessage.textContent = "My name is My Chatbot 🤖.";

    }

    else if (text.includes("html")) {

        botMessage.textContent =
            "HTML is used to create the structure of a webpage.";

    }

    else if (text.includes("css")) {

        botMessage.textContent =
            "CSS is used to style and design webpages.";

    }

    else if (text.includes("javascript")) {

        botMessage.textContent =
            "JavaScript is used to make webpages interactive.";

    }

    else if (text.includes("bye")) {

        botMessage.textContent = "Goodbye! 👋 Have a nice day.";

    }

    else {

        botMessage.textContent =
            "Sorry, I don't understand that. 😕";

    }


    // Add bot message to chat box
    chatBox.appendChild(botMessage);


    // Clear input
    input.value = "";


    // Scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}