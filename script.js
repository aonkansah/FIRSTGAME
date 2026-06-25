const snippets = {
  html: `<main>\n  <h1>My First Web Page</h1>\n  <p>I am learning HTML!</p>\n</main>`,
  css: `body {\n  font-family: Arial, sans-serif;\n  margin: 0;\n  padding: 1rem;\n  background: #f5f7ff;\n}`,
  javascript: `const skills = ["HTML", "CSS", "JavaScript"];\nskills.forEach((skill) => console.log("Learning " + skill));`,
  python: `name = "Coder"\nfor day in range(1, 4):\n    print(f"Day {day}: Keep building, {name}!")`,
  sql: `SELECT name, level\nFROM students\nWHERE level = 'Beginner'\nORDER BY name;`,
};

const languageSelect = document.getElementById("language");
const snippetElement = document.getElementById("snippet");
const copyButton = document.getElementById("copy-btn");
const copyStatus = document.getElementById("copy-status");

function renderSnippet(language) {
  snippetElement.textContent = snippets[language] ?? "Snippet unavailable.";
}

async function copySnippet() {
  const snippet = snippetElement.textContent;
  try {
    await navigator.clipboard.writeText(snippet);
    copyStatus.textContent = "Snippet copied!";
  } catch (_error) {
    copyStatus.textContent = "Copy failed. Please copy manually.";
  }
}

languageSelect.addEventListener("change", (event) => {
  renderSnippet(event.target.value);
  copyStatus.textContent = "";
});

copyButton.addEventListener("click", copySnippet);

renderSnippet(languageSelect.value);
