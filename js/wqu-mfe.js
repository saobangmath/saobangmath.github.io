(function () {
  const mounts = document.querySelectorAll(".module-md[data-md]");
  if (!mounts.length || typeof marked === "undefined") {
    return;
  }

  function wrapModuleHtml(rawHtml) {
    const temp = document.createElement("div");
    temp.innerHTML = rawHtml;

    const overviewHeading = Array.from(temp.querySelectorAll("h2")).find(
      (h) => h.textContent.trim().toLowerCase() === "overview"
    );

    const overview = document.createElement("div");
    overview.className = "module-overview text-secondary mb-3";

    if (overviewHeading) {
      let node = overviewHeading.nextSibling;
      overviewHeading.remove();
      while (node) {
        const next = node.nextSibling;
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "H2") {
          break;
        }
        overview.appendChild(node);
        node = next;
      }
    }

    const weeks = document.createElement("section");
    weeks.className = "card border-0 shadow-sm mb-4 module-weeks";

    const weekHeadings = Array.from(temp.querySelectorAll("h2"));
    weekHeadings.forEach((heading) => {
      const body = document.createElement("div");
      body.className = "card-body";

      const title = document.createElement("p");
      title.className = "text-secondary mb-2";
      title.innerHTML = `<strong>${heading.textContent.trim()}</strong>`;
      body.appendChild(title);

      const hr = document.createElement("hr");
      body.appendChild(hr);

      let node = heading.nextSibling;
      heading.remove();
      const contentBits = [];
      while (node) {
        const next = node.nextSibling;
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "H2") {
          break;
        }
        if (node.nodeType === Node.ELEMENT_NODE) {
          contentBits.push(node);
        } else if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          const p = document.createElement("p");
          p.textContent = node.textContent.trim();
          contentBits.push(p);
        }
        node = next;
      }

      const content = document.createElement("div");
      content.className = "text-secondary mb-0 module-week-content";
      contentBits.forEach((el) => {
        if (el.tagName === "P") {
          el.classList.add("mb-2");
        }
        content.appendChild(el);
      });
      body.appendChild(content);
      weeks.appendChild(body);
    });

    const fragment = document.createDocumentFragment();
    if (overview.childNodes.length) {
      fragment.appendChild(overview);
    }
    if (weeks.childNodes.length) {
      fragment.appendChild(weeks);
    }
    return fragment;
  }

  async function loadModule(mount) {
    const src = mount.getAttribute("data-md");
    if (!src || mount.dataset.loaded === "true") {
      return;
    }

    try {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const markdown = await response.text();
      const html = marked.parse(markdown);
      mount.replaceChildren(wrapModuleHtml(html));
      if (typeof renderMathInElement === "function") {
        renderMathInElement(mount, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
        });
      }
      mount.dataset.loaded = "true";
    } catch (error) {
      mount.textContent = `Could not load module notes (${src}).`;
      console.error("Failed to load module markdown:", src, error);
    }
  }

  mounts.forEach((mount) => {
    const collapse = mount.closest(".collapse");
    if (!collapse) {
      loadModule(mount);
      return;
    }

    // Prefetch so content is ready when opened; also load on first show.
    loadModule(mount);
    collapse.addEventListener("show.bs.collapse", () => loadModule(mount), {
      once: true,
    });
  });
})();
