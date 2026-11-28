import { renderEventsSection } from "./event.js";
const errorBackdrop = document.querySelector(".error-backdrop");
const errorModal = document.querySelector(".error-text-container");
const listEl = document.querySelector("[data-pagination-list]");
const body = document.querySelector("body");

const PAGE_SIZE = 20;
let currentPage = 1;
let totalPages = 1;
const errorArray = [
  "Oops, sorry, there’s some kind of error",
  "Event not found or has been removed",
  "Something went wrong on our side",
  "The request took too long to respond",
  "Couldn't load event information",
  "Ticket information is currently unavailable",
  "No internet connection",
  "Access to this event is restricted",
  "Failed to render event card",
  "Invalid event schedule data",
];
const getPages = (total, current) => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
};
const renderPagination = () => {
  if (!listEl) return;
  if (totalPages <= 1) {
    listEl.innerHTML = "";
    return;
  }
  listEl.innerHTML = getPages(totalPages, currentPage)
    .map((item) => {
      if (item === "...") {
        return `<li class="pagination__item"><span class="pagination__dots">...</span></li>`;
      }
      const activeClass =
        item === currentPage ? " pagination__btn--active" : "";
      return `
        <li class="pagination__item">
          <button type="button" class="pagination__btn${activeClass}" data-page="${item}">
            ${item}
          </button>
        </li>
      `;
    })
    .join("");
};
const loadPage = async (page) => {
  try {
    currentPage = page;
    totalPages = await renderEventsSection({ page, size: PAGE_SIZE });
    renderPagination();
  } catch (error) {
    const rnm = Math.floor(Math.random() * (max - min + 1) + min);
    body.classList.add("no-scroll");
    const errors = [];
    errors.push(errorArray[rnm], error);
    const errorHtml = madeMarkup({ title: errorArray[rnm], about: error });
    errorModal.innerHTML = "";
    errorModal.insertAdjacentHTML("beforeend", errorHtml);
    errorBackdrop.classList.remove("is-hidden");
  }
};
if (listEl) {
  listEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-page]");
    if (!btn) return;
    const page = Number(btn.dataset.page);
    if (!page || page === currentPage) return;
    loadPage(page);
  });
  loadPage(1);
}
const handleCloseErrorModal = (event) => {
  if (event.target.closest(".error-container")) return;
  errorBackdrop.classList.add("is-hidden");
  body.classList.remove("no-scroll");
};
const errorCloser = document.querySelector(".error-closer");
errorBackdrop.addEventListener("click", handleCloseErrorModal);

const handleCloseErrorModalByBtn = () => {
  errorBackdrop.classList.add("is-hidden");
  errorModal.innerHTML = "";
  body.classList.remove("no-scroll");
};
errorCloser.addEventListener("click", handleCloseErrorModalByBtn);
