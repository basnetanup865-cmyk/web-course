
const API = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER = 8;

// Temporary testing mode
const TEST_MODE = "";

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

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function getJSON(url, statusElement) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url);

    if (response.status === 429 && attempt < 2) {
      const seconds = Number(
        response.headers.get("Retry-After") || 3
      );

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
  if (price == null) {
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

  return new Date(date + "T12:00")
    .toLocaleDateString("fi-FI");
}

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

    if (TEST_MODE) {
      url.searchParams.set("simulate", TEST_MODE);
    }

    if (append && nextCursor) {
      url.searchParams.set("cursor", nextCursor);
    }

    const data = await getJSON(url, searchStatus);

    machines = append
      ? [...machines, ...data.items]
      : data.items;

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

if (searchInput && machineTable && machineList &&
    searchStatus && showMore && retryMachines) {

  searchStatus.setAttribute("role", "status");

  searchInput.addEventListener("input", renderMachines);

  showMore.addEventListener("click", () => {
    loadMachines(true);
  });

  retryMachines.addEventListener("click", () => {
    loadMachines(false);
  });

  loadMachines();
}

// Booking form

const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formStatus.textContent =
      "Thank you! Your demo booking request has been completed. No real booking was sent.";

    bookingForm.reset();
  });
}

// Customer details

const customerDetails = document.getElementById("customerDetails");
const customerStatus = document.getElementById("customerStatus");
const openingHours = document.getElementById("openingHours");
const retryCustomer = document.getElementById("retryCustomer");

async function loadCustomer() {
  customerStatus.textContent = "Loading contact details...";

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
        ? `${hour.open}â€“${hour.close}`
        : "Ask for opening hours";

      row.append(day, time);
      openingHours.appendChild(row);
    });

    if (hours.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");

      cell.colSpan = 2;
      cell.textContent = "Opening hours are not available.";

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

if (customerDetails && customerStatus &&
    openingHours && retryCustomer) {

  customerStatus.setAttribute("role", "status");

  retryCustomer.addEventListener("click", loadCustomer);

  loadCustomer();
}




