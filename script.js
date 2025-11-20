// НАСТРОЙКИ ТЕЛЕГРАМ
const BOT_TOKEN = "8517609195:AAFWYCopeFuveUbxo_sM1A7N23URNZ8x6O8";   // ← сюда токен
const CHAT_ID   = "-1003371057103";     // ← сюда id
const API_URL   = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

const form = document.getElementById("orderForm");
const successMsg = document.getElementById("successMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const message = `
Новая заявка:
Имя: ${data.get("name")}
Телефон: ${data.get("phone")}
Услуга: ${data.get("service")}
Комментарий: ${data.get("comment") || "-"}
  `;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });

    form.reset();
    successMsg.classList.add("show");

    setTimeout(() => successMsg.classList.remove("show"), 4000);

  } catch (err) {
    alert("Ошибка отправки.");
    console.error(err);
  }
});
