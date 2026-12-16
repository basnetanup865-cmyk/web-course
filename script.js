const API = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER = 8;

// E3 - Local storage helpers

function savePreference(key, value) {
  try {
    localStorage.setItem(`kone-kallio-${key}`, value);
  } catch {
    // Continue if storage is unavailable.
  }
}

function readPreference(key) {
  try {
    return localStorage.getItem(`kone-kallio-${key}`) ?? "";
  } catch {
    return "";
  }
}

// E4 - API helpers

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function getJSON(url, statusElement) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url);

    if (response.status === 429 && attempt < 2) {
      const retryAfter = response.headers.get("Retry-After");

      let seconds = 3;

      if (retryAfter !== null) {
        const numeric = Number(retryAfter);

        if (Number.isFinite(numeric)) {
          seconds = Math.max(0, numeric);
        } else {
          const date = Date.parse(retryAfter);

          if (Number.isFinite(date)) {
            seconds = Math.max(
              0,
              Math.ceil((date - Date.now()) / 1000)
            );
          }
        }
      }

      statusElement.textContent =
        `Server busy. Trying again in ${seconds} seconds...`;

      await wait(seconds * 1000);
      continue;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  }
}

function formatPrice(price) {
  if (price == null || !Number.isFinite(Number(price))) {
    return "Ask for price";
  }

  return Number(price).toLocaleString("fi-FI", {
    style: "currency",
    currency: "EUR"
  });
}

function formatDate(date) {
  if (!date) {
    return "Ask for availability";
  }

  const parsed = new Date(date + "T12:00");

  if (Number.isNaN(parsed.getTime())) {
    return "Ask for availability";
  }

  return parsed.toLocaleDateString("fi-FI");
}

// E4 - Machine listing

const searchInput = document.getElementById("machineSearch");
const machineTable = document.getElementById("machineTable");
const machineList = document.getElementById("machineList");
const searchStatus = document.getElementById("searchStatus");
const showMore = document.getElementById("showMore");
const retryMachines = document.getElementById("retryMachines");

let machines = [];
let nextCursor = null;
let total = 0;
let loading = false;
let failed = false;

function renderMachines() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = machines.filter(machine => {
    const text = `${machine.name ?? ""} ${machine.type ?? ""}`;
    return text.toLowerCase().includes(query);
  });

  machineList.replaceChildren();

  filtered.forEach(machine => {
    const row = document.createElement("tr");

    const name = document.createElement("th");
    name.scope = "row";
    name.textContent = machine.name ?? "Unnamed machine";

    row.appendChild(name);

    const values = [
      machine.type ?? "Not specified",

      machine.weight_kg == null
        ? "Not specified"
        : `${machine.weight_kg} kg`,

      formatPrice(machine.price_day),

      formatDate(machine.available_from),

      machine.accessories?.length
        ? machine.accessories.join(", ")
        : "None listed"
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    machineList.appendChild(row);
  });

  if (loading || failed) return;

  if (machines.length === 0) {
    searchStatus.textContent =
      "No rental machines are available right now.";
  } else if (filtered.length === 0) {
    searchStatus.textContent =
      "No machines match your search.";
  } else {
    searchStatus.textContent =
      `Showing ${filtered.length} of ${total} machines.`;
  }
}

async function loadMachines(append = false) {
  if (loading) return;

  loading = true;
  failed = false;

  searchStatus.textContent = "Loading machines...";

  machineTable.setAttribute("aria-busy", "true");

  showMore.disabled = true;
  retryMachines.hidden = true;

  try {
    const url = new URL(`${API}/items`);

    url.searchParams.set("customer", CUSTOMER);

    if (append && nextCursor) {
      url.searchParams.set("cursor", nextCursor);
    }

    const data = await getJSON(url, searchStatus);

    const items = data.items ?? [];

    machines = append
      ? [...machines, ...items]
      : items;

    total = data.total ?? machines.length;
    nextCursor = data.next ?? null;

    showMore.hidden = !nextCursor;

  } catch (error) {
    failed = true;

    searchStatus.textContent =
      "Machines could not be loaded. Please try again.";

    retryMachines.hidden = false;

    console.error(error);

  } finally {
    loading = false;

    machineTable.removeAttribute("aria-busy");

    showMore.disabled = false;

    renderMachines();
  }
}

if (
  searchInput &&
  machineTable &&
  machineList &&
  searchStatus &&
  showMore &&
  retryMachines
) {
  searchStatus.setAttribute("role", "status");

  // Restore saved search preference.

  searchInput.value = readPreference("machine-search");

  searchInput.addEventListener("input", () => {
    savePreference("machine-search", searchInput.value);

    renderMachines();
  });

  showMore.addEventListener("click", () => {
    loadMachines(true);
  });

  retryMachines.addEventListener("click", () => {
    loadMachines(false);
  });

  loadMachines();
}

// E3 - Custom booking form validation

const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

if (bookingForm && formStatus) {
  const customerName = document.getElementById("customerName");
  const email = document.getElementById("email");
  const machine = document.getElementById("machine");
  const rentalDate = document.getElementById("rentalDate");
  const delivery = document.getElementById("delivery");

  const fields = [
    customerName,
    email,
    machine,
    rentalDate,
    delivery
  ];

  function showError(field, message) {
    const errorElement =
      document.getElementById(`${field.id}Error`);

    field.setAttribute("aria-invalid", "true");

    if (errorElement) {
      errorElement.textContent = message;
      errorElement.hidden = false;
    }
  }

  function clearError(field) {
    const errorElement =
      document.getElementById(`${field.id}Error`);

    field.removeAttribute("aria-invalid");

    if (errorElement) {
      errorElement.textContent = "";
      errorElement.hidden = true;
    }
  }

  function validateField(field) {
    clearError(field);

    const value = field.value.trim();

    if (field === customerName && !value) {
      showError(field, "Please enter your full name.");
      return false;
    }

    if (field === email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(value) || field.validity.typeMismatch) {
        showError(
          field,
          "Please enter a valid email address."
        );

        return false;
      }
    }

    if (field === machine && !value) {
      showError(field, "Please select a machine.");
      return false;
    }

    if (field === rentalDate && !value) {
      showError(field, "Please select a rental date.");
      return false;
    }

    if (field === delivery && !value) {
      showError(field, "Please select a delivery method.");
      return false;
    }

    return true;
  }

  // Restore delivery preference without storing personal data.

  const savedDelivery = readPreference("delivery-method");

  if (
    Array.from(delivery.options).some(
      option => option.value === savedDelivery
    )
  ) {
    delivery.value = savedDelivery;
  }

  delivery.addEventListener("change", () => {
    savePreference("delivery-method", delivery.value);
  });

  fields.forEach(field => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });

    field.addEventListener("change", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    let firstError = null;

    fields.forEach(field => {
      const valid = validateField(field);

      if (!valid && firstError === null) {
        firstError = field;
      }
    });

    if (firstError) {
      formStatus.dataset.state = "error";

      formStatus.textContent =
        "Please correct the highlighted fields.";

      firstError.focus();

      return;
    }

    savePreference("delivery-method", delivery.value);

    formStatus.dataset.state = "success";

    formStatus.textContent =
      `Your demo booking request is ready: ${machine.value}, ` +
      `${formatDate(rentalDate.value)}, ${delivery.value}. ` +
      "No real booking was sent.";

    bookingForm.reset();

    delivery.value = readPreference("delivery-method");
  });
}

// E4 - Customer details

const customerDetails =
  document.getElementById("customerDetails");

const customerStatus =
  document.getElementById("customerStatus");

const openingHours =
  document.getElementById("openingHours");

const retryCustomer =
  document.getElementById("retryCustomer");

async function loadCustomer() {
  customerStatus.textContent =
    "Loading contact details...";

  retryCustomer.hidden = true;
  retryCustomer.disabled = true;

  customerDetails.setAttribute("aria-busy", "true");

  try {
    const url = new URL(`${API}/customer`);

    url.searchParams.set("customer", CUSTOMER);

    const data = await getJSON(url, customerStatus);

    customerDetails.replaceChildren();

    const details = [
      data.company,
      data.contact,
      data.address,
      data.town
    ];

    details.forEach(detail => {
      if (detail) {
        const line = document.createElement("div");

        line.textContent = detail;

        customerDetails.appendChild(line);
      }
    });

    openingHours.replaceChildren();

    const hours = data.hours ?? [];

    hours.forEach(hour => {
      const row = document.createElement("tr");

      const day = document.createElement("td");

      day.textContent = hour.days ?? "Not specified";

      const time = document.createElement("td");

      time.textContent = hour.open && hour.close
        ? `${hour.open} - ${hour.close}`
        : "Ask for opening hours";

      row.append(day, time);

      openingHours.appendChild(row);
    });

    if (hours.length === 0) {
      const row = document.createElement("tr");

      const cell = document.createElement("td");

      cell.colSpan = 2;

      cell.textContent =
        "Opening hours are not available.";

      row.appendChild(cell);

      openingHours.appendChild(row);
    }

    customerStatus.textContent =
      "Contact details loaded successfully.";

  } catch (error) {
    customerStatus.textContent =
      "Contact details could not be loaded. Please try again.";

    retryCustomer.hidden = false;

    console.error(error);

  } finally {
    retryCustomer.disabled = false;

    customerDetails.removeAttribute("aria-busy");
  }
}

if (
  customerDetails &&
  customerStatus &&
  openingHours &&
  retryCustomer
) {
  customerStatus.setAttribute("role", "status");

  retryCustomer.addEventListener("click", loadCustomer);

  loadCustomer();
}

// E7 - Campaign feature

async function loadCampaign() {
  const promo = document.getElementById("promo");

  if (!promo) return;

  try {
    const url = new URL(`${API}/promo`);

    url.searchParams.set("customer", CUSTOMER);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Campaign unavailable");
    }

    const campaign = await response.json();

    promo.replaceChildren();

    promo.dataset.id = campaign.id;
    promo.dataset.revealed = "false";

    const storageKey = `promo-${CUSTOMER}-${campaign.id}`;

    if (campaign.title && campaign.title.trim()) {
      const heading = document.createElement("h2");

      heading.textContent = campaign.title;

      promo.appendChild(heading);
    }

    const description = document.createElement("p");

    description.textContent = campaign.text;

    promo.appendChild(description);

    const code = document.createElement("p");

    code.textContent = campaign.code;
    code.hidden = true;

    promo.appendChild(code);

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = "Reveal campaign code";

    promo.appendChild(button);

    function revealCode() {
      code.hidden = false;

      promo.dataset.revealed = "true";

      button.remove();

      try {
        localStorage.setItem(storageKey, "true");
      } catch {
        // Campaign works even without storage.
      }
    }

    button.addEventListener("click", revealCode);

    try {
      if (localStorage.getItem(storageKey) === "true") {
        revealCode();
      }
    } catch {
      // Storage is unavailable.
    }

    promo.hidden = false;

  } catch (error) {
    promo.hidden = true;

    console.warn("Campaign could not be loaded:", error);
  }
}

loadCampaign();

// E8 - Advanced technology
// Service Worker registration

if (
  "serviceWorker" in navigator &&
  window.isSecureContext
) {
  navigator.serviceWorker.register("./sw.js")
    .then(registration => {
      console.log(
        "Service Worker registered successfully:",
        registration.scope
      );
    })
    .catch(error => {
      console.warn(
        "Service Worker registration failed:",
        error
      );
    });
}