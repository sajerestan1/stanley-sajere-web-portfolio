"use strict";
const ru = window.buildforgeRu;
const local = value => ru?.text(value) ?? value;
const qs = (q) => document.querySelector(q);
const all = (q) => Array.from(document.querySelectorAll(q));
const choices = all(".choices button");
const quizResult = qs("#quiz-result");
if (quizResult) choices.forEach((choice) => choice.addEventListener("click", () => {
  choices.forEach((button) => button.setAttribute("aria-pressed", String(button === choice)));
  quizResult.textContent = choice.dataset.correct === "true"
    ? local("Correct. The filename includes the subject, task, and week.")
    : local("Try again. Look for a name that tells you what’s inside and when you did the work.");
}));
const filters = qs(".filters button[data-filter]")?.closest(".filters");
if (filters) {
  filters.hidden = false;
  const projects = Array.from(filters.parentElement.querySelectorAll(".project[data-category]"));
  const buttons = Array.from(filters.querySelectorAll("button[data-filter]"));
  buttons.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
    projects.forEach((project) => project.hidden = filter !== "all" && filter !== project.dataset.category);
    const count = projects.filter((project) => !project.hidden).length;
    qs("#filter-status").textContent = ru ? "Показано работ: " + count + "." : count + (count === 1 ? " item shown." : " items shown.");
  }));
}
const booking = qs("#demo-booking");
if (booking) booking.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = qs("#demo-booking-result");
  const service = qs("#demo-service").selectedOptions[0].textContent, time = qs("#demo-time").selectedOptions[0].textContent;
  result.textContent = ru ? "Предпросмотр: " + service + ", " + time + ". Запись не создана." : "Preview only: " + service + " at " + time + ". No appointment was made.";
  result.hidden = false;
});
const flow = qs(".flow-board");
if (flow) {
  const before = [
    ["HOMEPAGE","Welcome to Juniper Studio","The homepage tells you to learn more, but doesn’t mention appointments.","Learn more"],
    ["ABOUT","Meet the studio","The About page talks about the salon. Look for its services.","View services"],
    ["SERVICES","Choose a service","The service list finally gives you a booking link.","Book an appointment"],
    ["BOOKING","You reached booking",ru ? "Здесь начинается запись в старой версии. Перейдите на вкладку «После», чтобы попробовать форму." : "This is where booking would begin on the old site. Switch to After to try the form.",""]
  ];
  let route = "before", step = 0, afterView = "home";
  const tabs = all(".flow-tab"), legacyNext = qs("#flow-next");
  const site = qs(".booking-demo-site"), home = qs("#flow-home"), bookingPanel = qs("#flow-after-booking");
  const form = qs("#flow-booking-form"), service = qs("#flow-service"), time = qs("#flow-time");
  const result = qs("#flow-booking-result"), summary = qs("#flow-booking-summary");
  const serviceButtons = all("[data-demo-service]"), panels = all("[data-service-panel]");
  const palettes = all("[data-palette]"), layouts = all("[data-layout]");
  function setDesign(buttons, dataKey, dataValue) {
    site.dataset[dataKey] = dataValue;
    buttons.forEach(button => button.setAttribute("aria-pressed", String((button.dataset.palette ?? button.dataset.layout) === dataValue)));
  }
  function clearResult() {
    result.hidden = true;
    summary.textContent = "";
  }
  function paint() {
    const isBefore = route === "before";
    const [label, title, copy, button] = before[step];
    const complete = isBefore ? !button : afterView === "booking";
    flow.dataset.demoRoute = route;
    flow.dataset.demoComplete = String(complete);
    qs("#flow-label").textContent = (ru ? (isBefore ? "ДО" : "ПОСЛЕ") : route.toUpperCase()) + " · " + local(isBefore ? label : (complete ? "BOOKING" : afterView === "home" ? "HOMEPAGE" : "SERVICES"));
    qs("#flow-title").textContent = local(title);
    qs("#flow-copy").textContent = local(copy);
    legacyNext.textContent = local(button || "Booking reached");
    legacyNext.disabled = !button;
    home.hidden = afterView === "booking";
    bookingPanel.hidden = !complete || isBefore;
    serviceButtons.forEach(candidate => candidate.setAttribute("aria-expanded", String(candidate.dataset.demoService === afterView)));
    panels.forEach(panel => { panel.hidden = panel.dataset.servicePanel !== afterView; });
    const count = isBefore ? step : complete ? 1 : 0;
    qs("#flow-count").textContent = ru
      ? (complete ? "Шагов до записи: " : "Шагов пройдено: ") + count + "."
      : complete ? "Reached booking in " + count + (count === 1 ? " step." : " steps.") : "Steps taken: " + count + ".";
    tabs.forEach(candidate => candidate.setAttribute("aria-pressed", String(candidate.dataset.flow === route)));
  }
  function startOver(resetDesign) {
    step = 0;
    afterView = "home";
    form.reset();
    clearResult();
    if (resetDesign) {
      setDesign(palettes, "demoTheme", "plum");
      setDesign(layouts, "demoLayout", "editorial");
    }
    paint();
  }
  function showHome() {
    afterView = "home";
    paint();
    qs("#flow-home-title").focus();
  }
  tabs.forEach(tab => tab.addEventListener("click", () => {
    if (route !== tab.dataset.flow) {
      route = tab.dataset.flow;
      startOver(false);
    }
  }));
  legacyNext.addEventListener("click", () => {
    if (step < before.length - 1) {
      step += 1;
      paint();
      qs("#flow-title").focus();
    }
  });
  palettes.forEach(button => button.addEventListener("click", () => setDesign(palettes, "demoTheme", button.dataset.palette)));
  layouts.forEach(button => button.addEventListener("click", () => setDesign(layouts, "demoLayout", button.dataset.layout)));
  serviceButtons.forEach(button => button.addEventListener("click", () => {
    const target = button.dataset.demoService;
    if (afterView === target) {
      afterView = "home";
      paint();
      return;
    }
    afterView = target;
    paint();
    qs("#" + button.getAttribute("aria-controls") + " h3").focus();
  }));
  all("[data-demo-book]").forEach(button => button.addEventListener("click", () => {
    afterView = "booking";
    form.reset();
    service.value = button.dataset.demoBook;
    clearResult();
    paint();
    qs("#flow-booking-title").focus();
  }));
  form.addEventListener("input", clearResult);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity() || route !== "after" || afterView !== "booking") return;
    summary.textContent = service.selectedOptions[0].textContent + " · " + time.selectedOptions[0].textContent;
    result.hidden = false;
    result.focus();
  });
  qs("#flow-back-home").addEventListener("click", showHome);
  qs("#flow-see-style").addEventListener("click", showHome);
  qs("#flow-reset").addEventListener("click", () => {
    startOver(true);
    qs(route === "after" ? "#flow-home-title" : "#flow-title").focus();
  });
  paint();
}
