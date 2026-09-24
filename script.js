const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const defaultButtonText = btn.innerText;

for (let select of dropdowns) {
    for (let code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if(select.name === "from" && code === "USD") {
            newOption.selected = true;
        }else if(select.name === "to" && code === "PKR") {
            newOption.selected = true;
        }
        select.appendChild(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    const flagImage = element.parentElement.querySelector("img");
    flagImage.classList.remove("flag-pulse");
    flagImage.src = newSrc;
    void flagImage.offsetWidth;
    flagImage.classList.add("flag-pulse");
}

const setLoadingState = (isLoading) => {
    btn.disabled = isLoading;
    btn.innerText = isLoading ? "Fetching Rate..." : defaultButtonText;
};

const updateMessage = (text) => {
    msg.classList.remove("is-updated");
    msg.innerText = text;
    void msg.offsetWidth;
    msg.classList.add("is-updated");
};

form.addEventListener("submit", async (evt) => {
    evt.preventDefault();

    const amtValue = Number(amount.value);
    if (Number.isNaN(amtValue) || amtValue <= 0) {
        updateMessage("Please enter a valid positive amount.");
        amount.focus();
        return;
    }

    setLoadingState(true);

    try {
        const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
        const response = await fetch(URL);

        if (!response.ok) {
            throw new Error("Exchange rate request failed.");
        }

        const data = await response.json();
        const rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
        const finalAmount = (amtValue * rate).toFixed(2);
        updateMessage(`${amtValue.toFixed(2)} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`);
    } catch (error) {
        updateMessage("Unable to fetch the latest rate right now. Please try again.");
    } finally {
        setLoadingState(false);
    }

});
