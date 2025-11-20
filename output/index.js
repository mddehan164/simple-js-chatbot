// chat box appear function
function appearChat() {
    document.getElementById("chatbox")?.classList.toggle("vanish");
}
let chat_btn = document.getElementById("chatNav");
let cancell_btn = document.getElementById("cancell");
chat_btn?.addEventListener("click", appearChat);
cancell_btn?.addEventListener("click", appearChat);
export {};
//# sourceMappingURL=index.js.map