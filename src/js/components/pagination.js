import { renderEventsSection } from "./event.js";
import { getEvents } from "../api.js";
import { getEventByPage } from "../api.js";
import Handlebars from "handlebars";
import tempalteEventList from "bundle-text:../../../src/templates/event.hbs";
const eventMakeMurkup = Handlebars.compile(tempalteEventList);
const listEl = document.querySelector("[data-pagination-list]");
const PAGE_SIZE = 20;
let currentPage = 1;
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
const renderPagination = async () => {
  try {
    const events = await getEvents();
    let totalPages = events.page.totalPages;
    if (totalPages > 50) {
      totalPages = 50;
    }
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
  } catch (error) {
    console.log(error);
  }
};
const loadPage = async (page) => {
  try {
    const eventList = document.querySelector(".event__list");

    const events = await getEvents();

    let totalPages = events.page.totalPages;

    if (totalPages > 50) {
      totalPages = 50;
    }
    currentPage = page;
    const data = await getEventByPage(currentPage);
    const html = eventMakeMurkup(normalizeDate(data));

    eventList.innerHTML = html;
    await renderPagination();
  } catch (error) {
    console.log("Помилка при завантаженні сторінки:", error);
  }
};
if (listEl) {
  listEl.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-page]");
    if (!btn) return;
    const page = Number(btn.dataset.page);
    if (!page || page === currentPage) return;
    await loadPage(page);
  });
  loadPage(1);
}
const normalizeDate = (data) => {
  const currentData = data._embedded.events;
  const normalizedEvents = [];
  for (const data of currentData) {
    const event = {
      img: data.images[0].url,
      name: data.name,
      date: data.dates.start.localDate,
      place: data._embedded.venues[0].city.name,
      id: data.id,
    };
    normalizedEvents.push(event);
  }
  return normalizedEvents;
};
