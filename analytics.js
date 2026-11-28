const preference = document.querySelector("#analytics-preference");
const measurementId = "G-93X69BE37G";
const consentKey = "quant-study-lab-analytics";

function updateAnalytics() {
  const enabled = localStorage.getItem(consentKey) === "enabled";
  preference.setAttribute("aria-pressed", String(enabled));
  preference.textContent = enabled
    ? "Disable optional analytics"
    : "Enable optional analytics";
  window["ga-disable-" + measurementId] = !enabled;
  if (
    !enabled ||
    window.gtag ||
    location.hostname !== "starfinger919-bit.github.io"
  )
    return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(script);
}

preference.addEventListener("click", () => {
  const enabled = localStorage.getItem(consentKey) === "enabled";
  localStorage.setItem(consentKey, enabled ? "disabled" : "enabled");
  updateAnalytics();
});
updateAnalytics();
