(function () {
  const mounts = document.querySelectorAll(".note-md[data-md]");
  if (!mounts.length || typeof marked === "undefined") {
    return;
  }

  function protectMath(markdown) {
    const blocks = [];
    const masked = markdown.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g, (match) => {
      const token = `%%MATH${blocks.length}%%`;
      blocks.push(match);
      return token;
    });
    return { masked, blocks };
  }

  function restoreMath(html, blocks) {
    return html.replace(/%%MATH(\d+)%%/g, (_, index) => blocks[Number(index)]);
  }

  async function loadNote(mount) {
    const src = mount.getAttribute("data-md");
    if (!src) {
      return;
    }

    try {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const markdown = await response.text();
      const { masked, blocks } = protectMath(markdown);
      const mdUrl = new URL(src, window.location.href);
      const temp = document.createElement("div");
      temp.innerHTML = restoreMath(marked.parse(masked), blocks);
      temp.querySelectorAll("img").forEach((img) => {
        const raw = img.getAttribute("src");
        if (raw && !/^[a-z]+:/i.test(raw) && !raw.startsWith("//")) {
          img.setAttribute("src", new URL(raw, mdUrl).href);
        }
      });
      mount.replaceChildren(...temp.childNodes);
      if (typeof renderMathInElement === "function") {
        renderMathInElement(mount, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
        });
      }
    } catch (error) {
      mount.textContent = "Could not load this note.";
      console.error("Failed to load research note:", src, error);
    }
  }

  mounts.forEach(loadNote);
})();
