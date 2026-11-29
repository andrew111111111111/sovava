import Handlebars from "handlebars";
import countryList from "bundle-text:../../../src/templates/country.hbs";
import templateError from "bundle-text:../../../src/templates/error.hbs";

import { countries } from "../data/countries";
import { renderCountryEvents, renderNameEvent } from "./event.js";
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
const madeMarkup = Handlebars.compile(templateError);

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
    const errors = [];
    errors.push(errorArray[rnm], error);
    const errorHtml = madeMarkup({ title: errorArray[rnm], about: error });
    errorModal.innerHTML = "";
    errorModal.insertAdjacentHTML("beforeend", errorHtml);
    errorBackdrop.classList.remove("is-hidden");
  }
});

const headerInput = document.querySelector(".header-input");

headerInput.addEventListener("input", async (e) => {
  try {
    await renderNameEvent(headerInput.value);
  } catch (error) {
    console.log(error);
    const rnm = Math.floor(Math.random() * (max - min + 1) + min);
    const errors = [];
    errors.push(errorArray[rnm], error);
    const errorHtml = madeMarkup({ title: errorArray[rnm], about: error });
    errorModal.innerHTML = "";
    errorModal.insertAdjacentHTML("beforeend", errorHtml);
    errorBackdrop.classList.remove("is-hidden");
  }
});

console.log("all right!");

