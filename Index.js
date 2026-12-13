const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwB-6tgDKa4pJ8p6RJvPfgHO1WZDBkMbj44UzNHY7SJov6J1jdyNsx9MQBNxEy_Z3Dv3A/exec";

window.addEventListener("DOMContentLoaded", async () => {
  const editor = document.getElementById("save-text");

  try {
    const response = await fetch(WEB_APP_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const savedText = await response.text();
    if (editor) editor.value = savedText;
  } catch (err) {
    console.error("Failed to load save:", err);
  }
});
