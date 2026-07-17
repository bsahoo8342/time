/* ==========================================================
   TIME CALCULATOR
   app.js
========================================================== */

/* ==========================================================
    CALCULATOR PAGE
========================================================== */

const startTimeInput = document.getElementById("startTime");
const addHoursInput = document.getElementById("addHours");
const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");
const currentTime = document.getElementById("currentTime");
const historyTable = document.getElementById("historyTable");

let currentDate = null;
let historyCount = 0;

/* ---------- Convert Date → 12 Hour ---------- */

function format12(date) {

    let h = date.getHours();
    let m = date.getMinutes();

    let period = h >= 12 ? "PM" : "AM";

    h = h % 12;

    if (h === 0) h = 12;

    return `${h}:${String(m).padStart(2, "0")} ${period}`;

}

/* ---------- Initialize ---------- */

if (startTimeInput) {

    startTimeInput.addEventListener("change", () => {

        const value = startTimeInput.value;

        if (!value) return;

        const [h, m] = value.split(":");

        currentDate = new Date();

        currentDate.setHours(parseInt(h));
        currentDate.setMinutes(parseInt(m));
        currentDate.setSeconds(0);

        currentTime.textContent = format12(currentDate);

        historyTable.innerHTML = `
        <tr>
            <td colspan="4" class="text-center text-muted">
                No calculations yet.
            </td>
        </tr>
        `;

        historyCount = 0;

    });

}

/* ---------- Add Hours ---------- */

if (addBtn) {

    addBtn.addEventListener("click", () => {

        if (!currentDate) {

            alert("Please select a starting time.");

            return;

        }

        let hrs = parseInt(addHoursInput.value);

        if (isNaN(hrs) || hrs < 0) {

            alert("Enter a valid integer hour.");

            return;

        }

        let previous = format12(currentDate);

        currentDate.setHours(currentDate.getHours() + hrs);

        let result = format12(currentDate);

        currentTime.textContent = result;

        historyCount++;

        if (historyCount === 1) {

            historyTable.innerHTML = "";

        }

        historyTable.innerHTML += `
        <tr>

            <td>${historyCount}</td>

            <td>${previous}</td>

            <td>+${hrs}</td>

            <td>${result}</td>

        </tr>
        `;

        addHoursInput.value = "";

        addHoursInput.focus();

    });

}

/* ---------- Reset ---------- */

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        if (!confirm("Reset calculator?"))
            return;

        currentDate = null;

        historyCount = 0;

        currentTime.innerHTML = "--:-- --";

        if (startTimeInput)
            startTimeInput.value = "";

        addHoursInput.value = "";

        historyTable.innerHTML = `
        <tr>
            <td colspan="4" class="text-center text-muted">
                No calculations yet.
            </td>
        </tr>
        `;

    });

}

/* ---------- ENTER KEY ---------- */

if (addHoursInput) {

    addHoursInput.addEventListener("keypress", function (e) {

        if (e.key === "Enter")
            addBtn.click();

    });

}

/* ==========================================================
    CONVERTER PAGE
========================================================== */

const time24 = document.getElementById("time24");
const convertBtn = document.getElementById("convertBtn");
const convertedTime = document.getElementById("convertedTime");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

/* ---------- Convert ---------- */

if (convertBtn) {

    convertBtn.addEventListener("click", () => {

        if (!time24.value) {

            alert("Please select time.");

            return;

        }

        const parts = time24.value.split(":");

        let h = parseInt(parts[0]);

        let m = parts[1];

        let period = h >= 12 ? "PM" : "AM";

        h = h % 12;

        if (h === 0)
            h = 12;

        convertedTime.innerHTML = `${h}:${m} ${period}`;

    });

}

/* ---------- Copy ---------- */

if (copyBtn) {

    copyBtn.addEventListener("click", () => {

        if (convertedTime.innerHTML === "--:-- --")
            return;

        navigator.clipboard.writeText(convertedTime.innerHTML);

        copyBtn.innerHTML = "Copied ✓";

        setTimeout(() => {

            copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';

        }, 1500);

    });

}

/* ---------- Clear ---------- */

if (clearBtn) {

    clearBtn.addEventListener("click", () => {

        time24.value = "";

        convertedTime.innerHTML = "--:-- --";

    });

}