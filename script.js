const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
};

const prices = document.querySelectorAll(".amount");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {
    prices.forEach(function (price) {
        price.textContent = price.dataset[period];
    });

    units.forEach(function (unit) {
        unit.textContent = period === "monthly" ? "per month" : "per year";
    });

    Object.keys(buttons).forEach(function (key) {
        buttons[key].setAttribute("aria-pressed", String(key === period));
        buttons[key].classList.toggle("active", key === period);
    });
}

buttons.monthly.addEventListener("click", function () {
    setPeriod("monthly");
});

buttons.yearly.addEventListener("click", function () {
    setPeriod("yearly");
});

setPeriod("monthly");
