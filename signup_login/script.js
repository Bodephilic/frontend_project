// app.js

// --- FORM REFERENCES ---
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const forgotForm = document.getElementById('forgot-form'); 

const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const forgotLink = document.querySelector('.forgot-link');
const backToLoginLink = document.getElementById('show-login-from-forgot');

// --- TRANSITION CONFIGURATION ---
const TRANSITION_DURATION = 300; 

/**
 * Handles the smooth transition between two forms.
 */
function switchForms(currentForm, nextForm, e) {
    e.preventDefault();
    
    // 1. Start the fade-out process on the current form
    currentForm.classList.add('fade-out');

    // 2. After the transition time, complete the switch
    setTimeout(() => {
        // a) Hide the current form completely
        currentForm.classList.remove('visible');
        currentForm.classList.add('hidden');
        currentForm.classList.remove('fade-out'); 

        // b) Prepare the next form for display
        nextForm.classList.remove('hidden');
        nextForm.classList.add('visible');

        // c) Start the fade-in process
        requestAnimationFrame(() => {
            nextForm.classList.remove('fade-out');
        });

    }, TRANSITION_DURATION);
}

// --- FORM SWITCHING EVENT LISTENERS ---
showSignupLink.addEventListener('click', (e) => switchForms(loginForm, signupForm, e));
showLoginLink.addEventListener('click', (e) => switchForms(signupForm, loginForm, e));
forgotLink.addEventListener('click', (e) => switchForms(loginForm, forgotForm, e));
backToLoginLink.addEventListener('click', (e) => switchForms(forgotForm, loginForm, e));


// --- LOCATION AND PHONE CODE LOGIC (Simplified) ---
const countrySelect = document.getElementById('country-select');
const countryCodeSelect = document.getElementById('country-code');

// Data Structure with countries and codes only
const countryData = {
    'AF': { name: 'Afghanistan', code: '+93' },
    'AL': { name: 'Albania', code: '+355' },
    'DZ': { name: 'Algeria', code: '+213' },
    'AR': { name: 'Argentina', code: '+54' },
    'AU': { name: 'Australia', code: '+61' },
    'BR': { name: 'Brazil', code: '+55' },
    'CA': { name: 'Canada', code: '+1' },
    'CN': { name: 'China', code: '+86' },
    'DE': { name: 'Germany', code: '+49' },
    'EG': { name: 'Egypt', code: '+20' },
    'FR': { name: 'France', code: '+33' },
    'GB': { name: 'United Kingdom', code: '+44' },
    'IN': { name: 'India', code: '+91' },
    'IT': { name: 'Italy', code: '+39' },
    'JP': { name: 'Japan', code: '+81' },
    'KR': { name: 'South Korea', code: '+82' },
    'MX': { name: 'Mexico', code: '+52' },
    'NG': { name: 'Nigeria', code: '+234' },
    'PK': { name: 'Pakistan', code: '+92' },
    'RU': { name: 'Russia', code: '+7' },
    'SA': { name: 'Saudi Arabia', code: '+966' },
    'ZA': { name: 'South Africa', code: '+27' },
    'US': { name: 'United States', code: '+1' },
    // A comprehensive list of the world's countries and codes (You can expand this list further)
    // --- START EXPANDED LIST ---
    'AD': { name: 'Andorra', code: '+376' },
    'AO': { name: 'Angola', code: '+244' },
    'BD': { name: 'Bangladesh', code: '+880' },
    'BE': { name: 'Belgium', code: '+32' },
    'CL': { name: 'Chile', code: '+56' },
    'CO': { name: 'Colombia', code: '+57' },
    'DK': { name: 'Denmark', code: '+45' },
    'FI': { name: 'Finland', code: '+358' },
    'GR': { name: 'Greece', code: '+30' },
    'ID': { name: 'Indonesia', code: '+62' },
    'IE': { name: 'Ireland', code: '+353' },
    'IL': { name: 'Israel', code: '+972' },
    'KE': { name: 'Kenya', code: '+254' },
    'MY': { name: 'Malaysia', code: '+60' },
    'NL': { name: 'Netherlands', code: '+31' },
    'NO': { name: 'Norway', code: '+47' },
    'PH': { name: 'Philippines', code: '+63' },
    'PL': { name: 'Poland', code: '+48' },
    'PT': { name: 'Portugal', code: '+351' },
    'SE': { name: 'Sweden', code: '+46' },
    'TH': { name: 'Thailand', code: '+66' },
    'TR': { name: 'Turkey', code: '+90' },
    'UA': { name: 'Ukraine', code: '+380' },
    'VN': { name: 'Vietnam', code: '+84' },
    // --- END EXPANDED LIST ---
};

// 1. Link Country selection to Country Code in Phone Field
countrySelect.addEventListener('change', function() {
    const selectedCountryKey = countrySelect.value;
    
    // Update Phone Country Code
    if (countryData[selectedCountryKey]) {
        const codeValue = countryData[selectedCountryKey].code;
        countryCodeSelect.value = codeValue;
    }
});

// Initial setup on page load - Dynamic population of country lists
document.addEventListener('DOMContentLoaded', function() {
    // Populate both country selectors from the countryData structure
    countrySelect.innerHTML = '<option value="" disabled selected>Select Country</option>';
    countryCodeSelect.innerHTML = ''; // Clear initial options

    // Sort countries by name for a better UX
    const sortedCountries = Object.keys(countryData).sort((a, b) => 
        countryData[a].name.localeCompare(countryData[b].name)
    );

    sortedCountries.forEach(key => {
        const country = countryData[key];
        
        // Populate the country selector
        const countryOption = new Option(country.name, key);
        countrySelect.add(countryOption);
        
        // Populate the country code selector
        const codeOption = new Option(`${country.name} (${country.code})`, country.code);
        codeOption.setAttribute('data-country', key);
        countryCodeSelect.add(codeOption);
    });

    // Set initial state for forms to hide them
    signupForm.classList.add('fade-out');
    forgotForm.classList.add('fade-out');
    
    // Set default selected country to NG (Nigeria)
    countrySelect.value = 'NG';
    countryCodeSelect.value = '+234';
});