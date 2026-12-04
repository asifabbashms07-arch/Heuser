(() => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const grid = document.getElementById("book-grid");
  const status = document.getElementById("status");
  const title = document.getElementById("results-title");
  const count = document.getElementById("result-count");
  const dialog = document.getElementById("book-dialog");
  const dialogContent = document.getElementById("dialog-content");
  const closeDialog = document.getElementById("close-dialog");

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("error", isError);
    status.hidden = false;
  }

  function makeCover(book, size = "M") {
    if (!book.cover_i) return "";
    return `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg`;
  }

  function createBookCard(book) {
    const card = document.createElement("article");
    card.className = "book-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${book.title || "Untitled"}`);

    const cover = document.createElement("div");
    cover.className = "cover-wrap";
    const imageUrl = makeCover(book);
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `Cover of ${book.title || "book"}`;
      image.loading = "lazy";
      image.onerror = () => {
        cover.innerHTML = '<span class="cover-placeholder">R.</span>';
      };
      cover.appendChild(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "cover-placeholder";
      placeholder.textContent = "R.";
      cover.appendChild(placeholder);
    }

    const info = document.createElement("div");
    info.className = "book-info";
    const heading = document.createElement("h3");
    heading.textContent = book.title || "Untitled";
    const author = document.createElement("p");
    author.className = "author";
    author.textContent = (book.author_name || ["Author unknown"]).slice(0, 2).join(", ");
    const year = document.createElement("span");
    year.className = "year";
    year.textContent = book.first_publish_year ? `FIRST PUBLISHED · ${book.first_publish_year}` : "PUBLICATION YEAR UNKNOWN";
    info.append(heading, author, year);
    card.append(cover, info);

    const open = () => showDetails(book);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    return card;
  }

  function showDetails(book) {
    dialogContent.replaceChildren();
    const layout = document.createElement("div");
    layout.className = "dialog-layout";

    if (makeCover(book, "L")) {
      const image = document.createElement("img");
      image.src = makeCover(book, "L");
      image.alt = `Cover of ${book.title || "book"}`;
      layout.appendChild(image);
    }

    const details = document.createElement("div");
    const label = document.createElement("span");
    label.className = "kicker";
    label.textContent = "CATALOGUE RECORD";
    const heading = document.createElement("h2");
    heading.textContent = book.title || "Untitled";
    const author = document.createElement("p");
    author.textContent = `Author: ${(book.author_name || ["Unknown"]).slice(0, 3).join(", ")}`;
    const year = document.createElement("p");
    year.textContent = `First published: ${book.first_publish_year || "Not listed"}`;
    const editions = document.createElement("p");
    editions.textContent = `Known editions: ${book.edition_count || "Not listed"}`;
    details.append(label, heading, author, year, editions);

    if (book.key) {
      const link = document.createElement("a");
      link.className = "record-link";
      link.href = `https://openlibrary.org${book.key}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "VIEW OPEN LIBRARY RECORD ↗";
      details.appendChild(link);
    }
    layout.appendChild(details);
    dialogContent.appendChild(layout);
    dialog.showModal();
  }

  async function searchBooks(query) {
    const cleanQuery = query.trim();
    if (!cleanQuery) {
      setStatus("Enter a title, author, or subject to begin your search.");
      return;
    }

    grid.replaceChildren();
    count.textContent = "";
    title.textContent = `Results for “${cleanQuery}”`;
    setStatus("Searching the Open Library catalogue…");

    try {
      const endpoint = new URL("https://openlibrary.org/search.json");
      endpoint.searchParams.set("q", cleanQuery);
      endpoint.searchParams.set("limit", "18");
      endpoint.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,edition_count");
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("The catalogue returned an unavailable response.");

      const data = await response.json();
      const books = Array.isArray(data.docs) ? data.docs : [];
      if (!books.length) {
        setStatus("No books matched that search. Try a different title, author, or subject.");
        return;
      }

      const fragment = document.createDocumentFragment();
      books.forEach((book) => fragment.appendChild(createBookCard(book)));
      grid.appendChild(fragment);
      status.hidden = true;
      count.textContent = `${books.length} RECORDS`;
    } catch (error) {
      console.error("Open Library request failed:", error);
      setStatus("We couldn't reach Open Library right now. Check your internet connection and try again in a moment.", true);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    searchBooks(input.value);
  });
  closeDialog.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  input.value = "architecture";
  searchBooks("architecture");
})();