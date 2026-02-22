let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");

let fromCurrency = document.getElementById("fromCurrency");
let toCurrency = document.getElementById("toCurrency");

let icon = document.getElementById("icon");
let btn = document.getElementById("convertBtn");

let resText = document.getElementById("resText");

let fromFlag = document.getElementById("fromFlag");
let toFlag = document.getElementById("toFlag");


const countryList = {
  USD: "US",
  INR: "IN",
  EUR: "EU",
  GBP: "GB",
  JPY: "JP",
  CAD: "CA",
  AUD: "AU",
  CNY: "CN",
  RUB: "RU",
  AED: "AE",
  SAR: "SA",
  SGD: "SG",
  NZD: "NZ",
  KRW: "KR",
  PKR: "PK",
  BDT: "BD",
  LKR: "LK",
  NPR: "NP",
  THB: "TH",
  ZAR: "ZA"
};

// Update Flag Function
function updateFlag(flagElement, currency) {

  let countryCode = countryList[currency];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  flagElement.src = newSrc;
}


// Convert Button
btn.addEventListener("click", convertCurrency);


async function convertCurrency() {

  let amount = Number(input1.value);
  let from = fromCurrency.value;
  let to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    alert("Please Enter Valid Amount");
    return;
  }

  if (from === to) {
    input2.value = amount;
    resText.innerText = `1 ${from} = 1 ${to}`;
    return;
  }

  try {

    resText.innerText = "Converting...";

    let url = `https://api.exchangerate-api.com/v4/latest/${from}`;

    let response = await fetch(url);
    let data = await response.json();

    let rate = data.rates[to];

    let result = amount * rate;

    input2.value = result.toFixed(2);

    resText.innerText = `1 ${from} = ${rate.toFixed(2)} ${to}`;

  } catch (error) {
    alert("Something went wrong. Check internet");
  }
}


// Swap Button
icon.addEventListener("click", () => {

  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;

  updateFlag(fromFlag, fromCurrency.value);
  updateFlag(toFlag, toCurrency.value);

  convertCurrency();
});


// Update flags when dropdown changes
fromCurrency.addEventListener("change", () => {
  updateFlag(fromFlag, fromCurrency.value);
});

toCurrency.addEventListener("change", () => {
  updateFlag(toFlag, toCurrency.value);
});


// Initial flags
updateFlag(fromFlag, fromCurrency.value);
updateFlag(toFlag, toCurrency.value);