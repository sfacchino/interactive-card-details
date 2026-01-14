const $InputCardHolder = document.querySelector("#cardholder");
const $textCardHolder = document.querySelector("#text-cardholder");
const $InputCardNumber = document.querySelector("#cardnumber");
const $textCardNumber = document.querySelector("#text-cardnumber");
const $InputCardMonth = document.querySelector("#month-cardholder");
const $textCardMonth = document.querySelector("#text-monthcard");
const $InputCardYears = document.querySelector("#years-cardholder");
const $textCardYears = document.querySelector("#text-yearscard")
const $InputCardCvc = document.querySelector("#cvc-cardholder")
const $textCardCvc = document.querySelector("#text-cardcvc")

$InputCardCvc = document.querySelector("input", (event) => {
    $textCardCvc.textContent = $InputCardCvc.value
})

$InputCardYears.addEventListener("input", (event) => {
    $textCardYears.textContent = event.currentTarget.value;
})

$InputCardMonth.addEventListener("input", (event) => {
    $textCardMonth.textContent = event.currentTarget.value;
})

$InputCardNumber.addEventListener("input", (event) => {
    $textCardNumber.textContent = event.currentTarget.value;
})

$InputCardHolder.addEventListener("input", (event) => {
    $textCardHolder.textContent = event.currentTarget.value;
})