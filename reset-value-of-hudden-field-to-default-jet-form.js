document.addEventListener("DOMContentLoaded", function () {

  const bedroomSelect = document.getElementById("number_of_bedrooms_standard");
  const hourlySelectId = "hourly-rates-standard";

  if (!bedroomSelect) return;

  function isHourlySelected() {
    const opt = bedroomSelect.options[bedroomSelect.selectedIndex];
    const text = (opt?.textContent || "").toLowerCase();
    const value = (bedroomSelect.value || "").toLowerCase();

    return text.includes("hourly") || value.includes("hourly");
  }

  function resetHourlyRates() {
    const hourly = document.getElementById(hourlySelectId);
    if (!hourly) return;

    // Reset to first option ("Choose Hourly Rates")
    hourly.selectedIndex = 0;

    // VERY IMPORTANT for JetFormBuilder recalculation
    hourly.dispatchEvent(new Event("change", { bubbles: true }));
    hourly.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // When bedrooms change
  bedroomSelect.addEventListener("change", function () {
    if (!isHourlySelected()) {
      resetHourlyRates();
    }
  });

  // Handle case where hourly field appears later (conditional rendering)
  const observer = new MutationObserver(function () {
    if (!isHourlySelected()) {
      resetHourlyRates();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

});
