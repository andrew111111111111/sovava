import Handlebars from "handlebars";
import countryList from "bundle-text:../../../src/templates/country.hbs";
import { countries } from "../data/countries";
import { renderCountryEvents } from "./event.js";
const body = document.querySelector("body");
const min = 0;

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
const max = errorArray.length;
const errorBackdrop = document.querySelector(".error-backdrop");
const errorModal = document.querySelector(".error-text-container");

const headerList = document.querySelector(".country-select");

const headerListMarkup = () => {
  const markup = Handlebars.compile(countryList);
  const result = markup(countries);
  headerList.innerHTML = result;
};

headerListMarkup();

const select = document.querySelector(".header-select");

select.addEventListener("change", async () => {
  try {
    await renderCountryEvents(select.value);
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
});

const handleCloseErrorModal = (event) => {
  if (event.target.closest(".error-container")) return;
  errorBackdrop.classList.add("is-hidden");
  body.classList.remove("no-scroll");
};
const errorCloser = document.querySelector(".error-closer");
errorBackdrop.addEventListener("click", handleCloseErrorModal);


headerInput.addEventListener("input", async (e) => {
  try {
    await renderNameEvent(headerInput.value);
  } catch (err) {
    console.log(err);
  }
})

const handleCloseErrorModalByBtn = () => {
  errorBackdrop.classList.add("is-hidden");
  errorModal.innerHTML = "";
  body.classList.remove("no-scroll");
};
errorCloser.addEventListener("click", handleCloseErrorModalByBtn);