# Currency Converter

Convert between 159 world currencies with live exchange rates and country flags, built with vanilla HTML, CSS, and JavaScript. Rates come from a free, keyless public API. A learning project from my web development practice series.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## Live Demo

**[ayyaz-currency-converter.vercel.app](https://ayyaz-currency-converter.vercel.app)**

## Features

- 159 currency codes to convert between
- Live exchange rates from the free [fawazahmed0 currency API](https://github.com/fawazahmed0/exchange-api) served via jsDelivr — no API key needed
- Country flag shown for each selected currency (FlagsAPI)
- Input validation: only positive amounts are converted, with a clear error message otherwise
- Loading state while rates are fetched, and graceful error handling if the request fails or a rate is unavailable

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (Fetch API)
- Font Awesome icons (CDN, with SRI hash)

## How to Run

```bash
git clone https://github.com/AyyazMunawar/Currency_Converter.git
cd Currency_Converter
```

Then open `index.html` in your browser. An internet connection is needed to fetch live rates and flags.

## Project Structure

```
Currency_Converter/
├── index.html   # Converter markup
├── style.css    # Styling
├── script.js    # Rate fetching, conversion, validation
└── codes.js     # Currency code → country code mapping (159 entries)
```

## What I Learned

- Calling a REST API with `fetch` and handling loading, success, and error states
- Validating user input before making a network request
- Building dropdowns dynamically from a data file and updating flag images on change
- Why pinning an API to an old dated version silently serves stale data

## Future Improvements

- Make the swap icon clickable to reverse the conversion
- Convert automatically on page load with default currencies
- Clean up obsolete currency codes in the list

## Author

**Ayyaz Munawar** — BSIT student learning web development
GitHub: [@AyyazMunawar](https://github.com/AyyazMunawar)

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
