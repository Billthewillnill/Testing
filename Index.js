const WEB_APP_URL = "https://script.google.com/macros/s/YOUR_DEPLOY_ID_HERE/exec";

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
