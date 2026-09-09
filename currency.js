const BASE_URL = "https://api.frankfurter.dev/v2/rate";

const currencySelects = document.querySelectorAll(".container2 select");
const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const amountInput = document.querySelector(".amount input");
const msg = document.querySelector(".msg");


// Populate currency dropdowns
for (const select of currencySelects) {
  for (const currCode in countryList) {
    const newOption = document.createElement("option");

    newOption.innerText = currCode;
    newOption.value = currCode;

    // Default currencies
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }

    select.appendChild(newOption);

    // Update flag when currency changes
    select.addEventListener("change", (event) => {
      updateFlag(event.target);
    });
  }
}


// Fetch and update exchange rate
const updateExchangeRate = async () => {
  let amount = Number(amountInput.value);

  // Validate amount
  if (!amount || amount <= 0) {
    amount = 1;
    amountInput.value = 1;
  }

  const fromCurrency = fromCurr.value;
  const toCurrency = toCurr.value;

  // Same currency conversion
  if (fromCurrency === toCurrency) {
    msg.innerText = `${amount.toFixed(2)} ${fromCurrency} = ${amount.toFixed(
      2
    )} ${toCurrency}`;

    return;
  }

  const URL = `${BASE_URL}/${fromCurrency}/${toCurrency}`;

  try {
    msg.innerText = "Fetching latest exchange rate...";

    const response = await fetch(URL);

    // Check API response
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    // Frankfurter API response contains:
    // {
    //   date: "2026-...",
    //   base: "USD",
    //   quote: "INR",
    //   rate: 89.1234
    // }

    const exchangeRate = data.rate;

    if (!exchangeRate) {
      throw new Error("Exchange rate not available");
    }

    const finalAmount = amount * exchangeRate;

    msg.innerText =
      `${amount.toFixed(2)} ${fromCurrency} = ` +
      `${finalAmount.toFixed(2)} ${toCurrency}`;

  } catch (error) {
    console.error("Error fetching exchange rate:", error);

    msg.innerText =
      "Failed to fetch the latest exchange rate. Please try again.";
  }
};


// Update country flag
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];

  const img = element.parentElement.querySelector("img");

  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

// Convert currency when button is clicked
btn.addEventListener("click", (event) => {
  event.preventDefault();

  updateExchangeRate();
});

// Fetch exchange rate when page loads
window.addEventListener("load", () => {
  updateExchangeRate();
});