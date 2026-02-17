const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

editor.addEventListener("input", updatePreview);

function updatePreview() {
    let text = editor.value;

    // Headings
    text = text.replace(/^### (.*$)/gim, "<h3>$1</h3>");
    text = text.replace(/^## (.*$)/gim, "<h2>$1</h2>");
    text = text.replace(/^# (.*$)/gim, "<h1>$1</h1>");

    // Bold
    text = text.replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>");

    // Italic
    text = text.replace(/\*(.*?)\*/gim, "<em>$1</em>");

    // Underline
    text = text.replace(/__(.*?)__/gim, "<u>$1</u>");

    // Strikethrough
    text = text.replace(/~~(.*?)~~/gim, "<del>$1</del>");

    // Code
    text = text.replace(/`(.*?)`/gim, "<code>$1</code>");

    // Blockquote
    text = text.replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>");

    // Unordered List
    text = text.replace(/^\- (.*$)/gim, "<li>$1</li>");
    text = text.replace(/(<li>.*<\/li>)/gims, "<ul>$1</ul>");

    // Ordered List
    text = text.replace(/^\d+\. (.*$)/gim, "<li>$1</li>");

    // Highlight
    text = text.replace(/==(.*?)==/gim, "<mark>$1</mark>");

    // Custom Red Color
    text = text.replace(/\{red\}(.*?)\{\/red\}/gim, "<span style='color:red;'>$1</span>");

    // Line Break
    text = text.replace(/\n/gim, "<br>");

    preview.innerHTML = text;
}

function addMarkdown(value) {
    editor.value += value + "\n";
    updatePreview();
}

function clearText() {
    editor.value = "";
    preview.innerHTML = "";
}

function downloadFile() {
    const blob = new Blob([editor.value], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "advanced-markdown.md";
    a.click();
}