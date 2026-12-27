const APP_VERSION = "0.1.0";

const versionElement = document.getElementById("app-version");

if (versionElement) {
  versionElement.textContent = APP_VERSION;
} else {
  console.error("Element with id 'app-version' was not found.");
}
