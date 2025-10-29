// === NAVIGATION & APP BUTTONS =================
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).classList.add('active');
        });
    });

    // Initialize all apps
    initSlider();
    initCalculator();
    initCurrencyConverter();
    initWeatherApp();
    initUnitConverter();
    initKeyboardNavigation();
});

// ================= KEYBOARD NAVIGATION =================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Alt + Number for quick navigation (1-5)
        if (e.altKey && e.key >= '1' && e.key <= '5') {
            e.preventDefault();
            const appIndex = parseInt(e.key) - 1;
            const apps = ['home', 'calculator', 'currency', 'weather', 'unit'];
            if (apps[appIndex]) {
                showApp(apps[appIndex]);
            }
        }

        // Escape key to go home
        if (e.key === 'Escape') {
            e.preventDefault();
            showApp('home');
        }

        // Tab navigation between apps
        if (e.key === 'Tab' && e.altKey) {
            e.preventDefault();
            const currentSection = document.querySelector('.section.active');
            if (currentSection) {
                const sections = ['home', 'calculator', 'currency', 'weather', 'unit'];
                const currentIndex = sections.indexOf(currentSection.id);
                const nextIndex = (currentIndex + 1) % sections.length;
                showApp(sections[nextIndex]);
            }
        }
    });
}

// ================= APP BUTTONS FUNCTIONALITY =================
function showApp(appName) {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    // Remove active classes from all
    navLinks.forEach(link => link.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));
    
    // Add active class to target section
    const targetSection = document.getElementById(appName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Add active class to corresponding nav link
    const targetNavLink = document.querySelector(`.nav-link[href="#${appName}"]`);
    if (targetNavLink) {
        targetNavLink.classList.add('active');
    }

    // Focus management for accessibility
    setTimeout(() => {
        const focusableElements = targetSection.querySelector('button, input, select, [tabindex]');
        if (focusableElements) {
            focusableElements.focus();
        }
    }, 100);
}

// ================= FADE SLIDER =================
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0, slideInterval;

    function showSlide(n) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show new slide
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() { 
        showSlide(currentSlide + 1); 
    }
    
    function prevSlide() { 
        showSlide(currentSlide - 1); 
    }
    
    function startSlider() { 
        slideInterval = setInterval(nextSlide, 4000); 
    }
    
    function stopSlider() { 
        clearInterval(slideInterval); 
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => { 
            stopSlider(); 
            nextSlide(); 
            startSlider(); 
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => { 
            stopSlider(); 
            prevSlide(); 
            startSlider(); 
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => { 
            stopSlider(); 
            showSlide(index); 
            startSlider(); 
        });
    });

    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopSlider);
        sliderContainer.addEventListener('mouseleave', startSlider);
    }

    // Keyboard navigation for slider
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('home').classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stopSlider();
                prevSlide();
                startSlider();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stopSlider();
                nextSlide();
                startSlider();
            } else if (e.key >= '1' && e.key <= '4') {
                e.preventDefault();
                stopSlider();
                showSlide(parseInt(e.key) - 1);
                startSlider();
            }
        }
    });
    
    // Start the slider
    startSlider();
}

// ================= CALCULATOR (✅ % FIXED) =================
function initCalculator() {
    const display = document.getElementById('calc-display');
    const buttons = document.querySelectorAll('.calc-btn');
    let currentInput = '', operator = '', previousInput = '';

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const value = this.textContent;
            handleCalculatorInput(value);
        });
    });

    function handleCalculatorInput(value) {
        if (value === 'C') {
            // Clear everything
            currentInput = ''; 
            previousInput = ''; 
            operator = ''; 
            display.value = '';
        } else if (value === 'CE') {
            // Clear current input only
            currentInput = ''; 
            display.value = '';
        } else if (value === '=') {
            // Perform calculation
            if (currentInput && previousInput && operator) {
                currentInput = calculate(previousInput, currentInput, operator);
                display.value = currentInput; 
                previousInput = ''; 
                operator = '';
            }
        } else if (['+', '-', '*', '/', '%'].includes(value)) {
            // Handle operators
            if (currentInput) {
                if (previousInput && operator) {
                    currentInput = calculate(previousInput, currentInput, operator);
                }
                operator = value; 
                previousInput = currentInput; 
                currentInput = '';
                display.value = previousInput + ' ' + operator;
            }
        } else {
            // Handle numbers and decimal
            if (value === '.' && currentInput.includes('.')) return;
            currentInput += value; 
            display.value = currentInput;
        }
    }

    // ✅ FIXED % CALCULATION LOGIC
    function calculate(a, b, op) {
        a = parseFloat(a);
        b = parseFloat(b);
        
        switch (op) {
            case '+': 
                return (a + b).toString();
            case '-': 
                return (a - b).toString();
            case '*': 
                return (a * b).toString();
            case '/': 
                return b !== 0 ? (a / b).toString() : 'Error';
            case '%': 
                return ((a * b) / 100).toString(); // ✅ Corrected Percentage
            default: 
                return b.toString();
        }
    }

    // Enhanced Keyboard support
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('calculator').classList.contains('active')) {
            const key = e.key;
            const validKeys = ['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/','%','Enter','Escape','Backspace', '=', 'c', 'C'];
            
            if (validKeys.includes(key)) {
                e.preventDefault();
                
                if (key === 'Enter' || key === '=') {
                    handleCalculatorInput('=');
                } else if (key === 'Escape') {
                    handleCalculatorInput('C');
                } else if (key === 'Backspace') {
                    currentInput = currentInput.slice(0, -1);
                    display.value = currentInput;
                } else if (key.toLowerCase() === 'c') {
                    handleCalculatorInput('C');
                } else {
                    handleCalculatorInput(key);
                }
            }
        }
    });

    // Focus management for calculator
    display.addEventListener('focus', function() {
        this.select();
    });
}

// ================= CURRENCY CONVERTER (REAL API) =================
function initCurrencyConverter() {
    const amountInput = document.getElementById('amount');
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    const convertedAmount = document.getElementById('converted-amount');
    const convertBtn = document.getElementById('convert-btn');
    const swapBtn = document.getElementById('swap-currencies');
    const resultDiv = document.getElementById('conversion-result');

    let exchangeRates = {};
    let lastConversion = null;

    async function fetchRates(base = 'USD') {
        try {
            resultDiv.textContent = "Fetching latest rates...";
            const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
            const data = await res.json();
            exchangeRates = data.rates;
            return true;
        } catch (error) {
            console.error("Error fetching rates:", error);
            resultDiv.textContent = "Unable to fetch live rates. Using cached data.";
            return false;
        }
    }

    async function convertCurrency() {
        const amount = parseFloat(amountInput.value);
        const from = fromCurrency.value;
        const to = toCurrency.value;

        if (isNaN(amount) || amount <= 0) {
            resultDiv.textContent = "Please enter a valid amount.";
            return;
        }

        const success = await fetchRates(from);
        if (!exchangeRates[to]) {
            resultDiv.textContent = "Conversion rate not available.";
            return;
        }

        const rate = exchangeRates[to];
        const result = amount * rate;
        convertedAmount.value = result.toFixed(2);
        
        // Store last conversion for quick reference
        lastConversion = { amount, from, to, rate, result };
        
        resultDiv.innerHTML = `
            <strong>${amount} ${from} = ${result.toFixed(2)} ${to}</strong><br>
            <small>1 ${from} = ${rate.toFixed(4)} ${to} | 1 ${to} = ${(1/rate).toFixed(4)} ${from}</small>
        `;
    }

    function swapCurrencies() {
        const temp = fromCurrency.value;
        fromCurrency.value = toCurrency.value;
        toCurrency.value = temp;
        
        // Swap amounts if we have a previous conversion
        if (lastConversion) {
            amountInput.value = lastConversion.result.toFixed(2);
        }
        
        convertCurrency();
    }

    // Auto-convert when input changes
    if (amountInput) {
        amountInput.addEventListener('input', convertCurrency);
    }
    
    if (fromCurrency) {
        fromCurrency.addEventListener('change', convertCurrency);
    }
    
    if (toCurrency) {
        toCurrency.addEventListener('change', convertCurrency);
    }

    if (convertBtn) {
        convertBtn.addEventListener('click', convertCurrency);
    }
    
    if (swapBtn) {
        swapBtn.addEventListener('click', swapCurrencies);
    }

    // Keyboard shortcuts for currency converter
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('currency').classList.contains('active')) {
            if (e.key === 'Enter') {
                e.preventDefault();
                convertCurrency();
            } else if (e.key === 's' && e.altKey) {
                e.preventDefault();
                swapCurrencies();
            } else if (e.key === 'r' && e.altKey) {
                e.preventDefault();
                amountInput.value = '1';
                convertCurrency();
            }
        }
    });

    // Initial conversion
    convertCurrency();
}

// ================= WEATHER APP (NO API KEY NEEDED ✅) =================
function initWeatherApp() {
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-weather');
    const cityName = document.getElementById('city-name');
    const temperature = document.getElementById('temperature');
    const weatherDescription = document.getElementById('weather-description');
    const humidity = document.getElementById('humidity');
    const windSpeed = document.getElementById('wind-speed');
    const feelsLike = document.getElementById('feels-like');
    const pressure = document.getElementById('pressure');
    const weatherIcon = document.querySelector('.weather-icon i');

    let currentWeatherData = null;

    async function getWeather() {
        const city = cityInput.value.trim() || "Karachi";
        if (cityName) cityName.textContent = "Loading...";
        if (weatherIcon) weatherIcon.className = "fas fa-spinner fa-spin";

        try {
            const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
            const data = await res.json();
            const current = data.current_condition[0];
            const area = data.nearest_area[0];

            currentWeatherData = {
                city: area.areaName[0].value,
                country: area.country[0].value,
                temperature: current.temp_C,
                description: current.weatherDesc[0].value,
                humidity: current.humidity,
                windSpeed: current.windspeedKmph,
                feelsLike: current.FeelsLikeC,
                pressure: current.pressure
            };

            updateWeatherDisplay();
            
        } catch (err) {
            console.error("Weather fetch error:", err);
            if (cityName) cityName.textContent = "Error fetching data";
            if (weatherIcon) weatherIcon.className = "fas fa-exclamation-triangle";
        }
    }

    function updateWeatherDisplay() {
        if (!currentWeatherData) return;

        const { city, country, temperature: temp, description, humidity: hum, windSpeed: wind, feelsLike: feels, pressure: press } = currentWeatherData;

        if (cityName) cityName.textContent = `${city}, ${country}`;
        if (temperature) temperature.textContent = `${temp}°C`;
        if (weatherDescription) weatherDescription.textContent = description;
        if (humidity) humidity.textContent = `${hum}%`;
        if (windSpeed) windSpeed.textContent = `${wind} km/h`;
        if (feelsLike) feelsLike.textContent = `${feels}°C`;
        if (pressure) pressure.textContent = `${press} hPa`;

        const desc = description.toLowerCase();
        const iconMap = {
            "sunny": "fas fa-sun",
            "clear": "fas fa-sun",
            "partly cloudy": "fas fa-cloud-sun",
            "cloudy": "fas fa-cloud",
            "overcast": "fas fa-cloud",
            "rain": "fas fa-cloud-rain",
            "light rain": "fas fa-cloud-rain",
            "heavy rain": "fas fa-cloud-showers-heavy",
            "thunder": "fas fa-bolt",
            "snow": "fas fa-snowflake",
            "mist": "fas fa-smog",
            "fog": "fas fa-smog"
        };
        
        if (weatherIcon) {
            weatherIcon.className = iconMap[desc] || "fas fa-cloud";
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', getWeather);
    }
    
    if (cityInput) {
        cityInput.addEventListener('keypress', e => { 
            if (e.key === 'Enter') getWeather(); 
        });
    }

    // Keyboard shortcuts for weather app
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('weather').classList.contains('active')) {
            if (e.key === 'F5' || (e.key === 'r' && e.ctrlKey)) {
                e.preventDefault();
                getWeather();
            } else if (e.key === 'f' && e.altKey) {
                e.preventDefault();
                cityInput.focus();
                cityInput.select();
            }
        }
    });

    // Auto-refresh weather every 10 minutes
    setInterval(getWeather, 10 * 60 * 1000);

    // Default load
    getWeather();
}

// ================= UNIT CONVERTER =================
function initUnitConverter() {
    const categorySelect = document.getElementById('category');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const unitValue = document.getElementById('unit-value');
    const convertedUnit = document.getElementById('converted-unit');
    const convertUnitBtn = document.getElementById('convert-unit-btn');
    const swapUnitsBtn = document.getElementById('swap-units');
    const unitResult = document.getElementById('unit-result');

    const units = {
        length: { 
            meter: 1, 
            kilometer: 1000, 
            centimeter: 0.01, 
            millimeter: 0.001, 
            mile: 1609.34, 
            yard: 0.9144, 
            foot: 0.3048, 
            inch: 0.0254 
        },
        weight: { 
            kilogram: 1, 
            gram: 0.001, 
            pound: 0.453592, 
            ounce: 0.0283495,
            ton: 1000
        },
        temperature: { 
            celsius: 'celsius', 
            fahrenheit: 'fahrenheit', 
            kelvin: 'kelvin' 
        },
        area: {
            'square meter': 1,
            'square kilometer': 1000000,
            'square mile': 2589988.11,
            'square yard': 0.836127,
            'square foot': 0.092903,
            'square inch': 0.00064516,
            acre: 4046.86,
            hectare: 10000
        },
        volume: {
            liter: 1,
            'milliliter': 0.001,
            'cubic meter': 1000,
            'cubic centimeter': 0.001,
            gallon: 3.78541,
            quart: 0.946353,
            pint: 0.473176,
            'fluid ounce': 0.0295735
        }
    };

    function populateUnits() {
        const category = categorySelect.value;
        const unitList = units[category];
        
        if (!unitList) return;
        
        fromUnit.innerHTML = ''; 
        toUnit.innerHTML = '';
        
        Object.keys(unitList).forEach(unit => {
            const o1 = document.createElement('option');
            const o2 = document.createElement('option');
            o1.value = o2.value = unit;
            o1.textContent = o2.textContent = unit.charAt(0).toUpperCase() + unit.slice(1);
            fromUnit.appendChild(o1);
            toUnit.appendChild(o2);
        });
        
        // Auto-convert after populating units
        convertUnits();
    }

    function convertUnits() {
        const value = parseFloat(unitValue.value) || 0;
        const from = fromUnit.value;
        const to = toUnit.value;
        const cat = categorySelect.value;

        if (isNaN(value)) { 
            if (unitResult) unitResult.textContent = "Enter valid number"; 
            return; 
        }

        let result;
        
        if (cat === 'temperature') {
            // Temperature conversions
            if (from === 'celsius' && to === 'fahrenheit') {
                result = (value * 9/5) + 32;
            } else if (from === 'fahrenheit' && to === 'celsius') {
                result = (value - 32) * 5/9;
            } else if (from === 'celsius' && to === 'kelvin') {
                result = value + 273.15;
            } else if (from === 'kelvin' && to === 'celsius') {
                result = value - 273.15;
            } else if (from === 'fahrenheit' && to === 'kelvin') {
                result = (value - 32) * 5/9 + 273.15;
            } else if (from === 'kelvin' && to === 'fahrenheit') {
                result = (value - 273.15) * 9/5 + 32;
            } else {
                result = value; // Same unit
            }
            
            if (convertedUnit) convertedUnit.value = result.toFixed(2);
            if (unitResult) unitResult.textContent = `${value}° ${from} = ${result.toFixed(2)}° ${to}`;
        } else {
            // Other unit conversions
            const fromFactor = units[cat][from];
            const toFactor = units[cat][to];
            
            if (fromFactor && toFactor) {
                result = (value * fromFactor) / toFactor;
                if (convertedUnit) convertedUnit.value = result.toFixed(6);
                if (unitResult) unitResult.textContent = `${value} ${from} = ${result.toFixed(6)} ${to}`;
            }
        }
    }

    // Auto-convert on input changes
    if (unitValue) {
        unitValue.addEventListener('input', convertUnits);
    }
    
    if (categorySelect) {
        categorySelect.addEventListener('change', populateUnits);
    }
    
    if (fromUnit) {
        fromUnit.addEventListener('change', convertUnits);
    }
    
    if (toUnit) {
        toUnit.addEventListener('change', convertUnits);
    }
    
    if (convertUnitBtn) {
        convertUnitBtn.addEventListener('click', convertUnits);
    }
    
    if (swapUnitsBtn) {
        swapUnitsBtn.addEventListener('click', () => {
            const tmp = fromUnit.value;
            fromUnit.value = toUnit.value;
            toUnit.value = tmp;
            convertUnits();
        });
    }

    // Keyboard shortcuts for unit converter
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('unit').classList.contains('active')) {
            if (e.key === 'Enter') {
                e.preventDefault();
                convertUnits();
            } else if (e.key === 's' && e.altKey) {
                e.preventDefault();
                const tmp = fromUnit.value;
                fromUnit.value = toUnit.value;
                toUnit.value = tmp;
                convertUnits();
            } else if (e.key === 'r' && e.altKey) {
                e.preventDefault();
                unitValue.value = '1';
                convertUnits();
            }
        }
    });

    // Initialize
    populateUnits();
}

console.log("✅ All-in-One Utility App initialized — All features active with keyboard support!");

// menu button
const togglebutton = document.getElementById("toggle");
const navlinks = document.getElementById("nav-links");
togglebutton.addEventListener("click", ()=>{
    navlinks.classList.toggle("active")
})