const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxLOn5y6uWf86wtpdz7-U_xpRZL6UodOoeAziCNKj8scMlotUxOjbQJTvWLXiUM0-4HdQ/exec";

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
