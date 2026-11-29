import Handlebars from "handlebars";
import tempalteEventList from "bundle-text:../../../src/templates/event.hbs";
import templateError from "bundle-text:../../../src/templates/error.hbs";

import bonusEvent from "bundle-text:../../templates/bonus.hbs";
import { getEvents, getEventByCountry, getEventByName } from "../api.js";
const bonus = document.querySelector(".bonus__list");
const errorBackdrop = document.querySelector(".error-backdrop");
const body = document.querySelector("body");
const madeMarkup = Handlebars.compile(templateError);

const errorModal = document.querySelector(".error-text-container");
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
const eventMakeMurkup = Handlebars.compile(tempalteEventList);

const min = 0;
const max = 19;

const renderSections = async () => {
  try {
    const eventList = document.querySelector(".event__list");
    const data = await getEvents();

    const html = eventMakeMurkup(normalizeDate(data));
    eventList.innerHTML = html;
    //========================================
    const events = document.querySelectorAll(".event__item");
    for (let i = 0; i < 3; i++) {
      const rnm = Math.floor(Math.random() * (max - min + 1) + min);
      const event = events[rnm];
      bonus.append(event);
    }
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

renderSections();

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

const normalizeEvent = (data, id) => {
  const normalizedEvents = [];
  const currentEvent = data._embedded.events[id];
  const event = {
    img: currentEvent.images[0].url,
    name: currentEvent.name,
    date: currentEvent.dates.start.localDate,
    place: currentEvent._embedded.venues[0].city.name,
    id: currentEvent.id,
  };
  console.log(event);
  normalizedEvents.push(event);
};

export const renderEventsSection = async ({ page = 1, size = 20 } = {}) => {
  const eventList = document.querySelector(".event__list");
  if (!eventList) return 1;
  const data = await getEvents({ page, size });
  const html = eventMakeMurkup(normalizeDate(data));
  eventList.innerHTML = html;
  const apiTotalPages = data?.page?.totalPages ?? 1;
  return Math.min(apiTotalPages, 50);
};
export const renderCountryEvents = async (country) => {
  const eventList = document.querySelector(".event__list");
  const data = await getEventByCountry(country);
  const eventHtml = eventMakeMurkup(normalizeDate(data));
  eventList.innerHTML = eventHtml;
};

export const renderNameEvent = async (name) => {
  const eventList = document.querySelector(".event__list");
  const data = await getEventByName(name);
  const eventHtml = eventMakeMurkup(normalizeDate(data));
  eventList.innerHTML = eventHtml;
};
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
