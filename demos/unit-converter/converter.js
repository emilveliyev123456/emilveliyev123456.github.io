const conversionFactors = {
  cm: 0.01,
  m: 1,
  km: 1000,
};

const form = document.querySelector("#converter-form");
const quantity = document.querySelector("#quantity");
const fromUnit = document.querySelector("#from-unit");
const toUnit = document.querySelector("#to-unit");
const result = document.querySelector("#converter-result");
const numberFormatter = new Intl.NumberFormat(undefined, { maximumSignificantDigits: 8 });

form.addEventListener("submit", event => {
  event.preventDefault();
  const value = quantity.valueAsNumber;
  if (!Number.isFinite(value) || value < 0) {
    result.textContent = "Enter a valid non-negative length.";
    quantity.focus();
    return;
  }

  const valueInMetres = value * conversionFactors[fromUnit.value];
  const convertedValue = valueInMetres / conversionFactors[toUnit.value];
  if (!Number.isFinite(convertedValue)) {
    result.textContent = "That value is too large to convert.";
    quantity.focus();
    return;
  }

  result.textContent = `${numberFormatter.format(value)} ${fromUnit.value} = ${numberFormatter.format(convertedValue)} ${toUnit.value}`;
});
