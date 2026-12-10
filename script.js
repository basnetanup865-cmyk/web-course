
const searchInput = document.getElementById("machineSearch");
const machineTable = document.getElementById("machineTable");
const searchStatus = document.getElementById("searchStatus");

if (searchInput && machineTable && searchStatus) {
  const rows = machineTable.querySelectorAll("tbody tr");

  function filterMachines() {
    const query = searchInput.value.trim().toLowerCase();
    let count = 0;

    rows.forEach(function (row) {
      const name = row.cells[0].textContent;
      const type = row.cells[1].textContent;
      const text = (name + " " + type).toLowerCase();
      const matches = text.includes(query);

      row.hidden = !matches;

      if (matches) {
        count++;
      }
    });

    searchStatus.textContent = count + " machine(s) found.";
  }

  searchInput.addEventListener("input", filterMachines);

  filterMachines();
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
