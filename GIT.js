const themeToggleBtns = document.querySelectorAll('.theme-toggle');
const themeIcons = document.querySelectorAll('.theme-icon');

function updateThemeIcons(isDark) {
    themeIcons.forEach(icon => {
        if (isDark) {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
} else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
}


themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        
        if (isDark) {
            localStorage.theme = 'dark';
            updateThemeIcons(true);
        } else {
            localStorage.theme = 'light';
            updateThemeIcons(false);
        }
    });
});

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin123';

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value.trim();

    if (enteredUsername === DEMO_USERNAME && enteredPassword === DEMO_PASSWORD) {
        loginPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
        dashboardPage.classList.add('flex');
    } else {
        alert('Invalid credentials! Please use admin / admin123');
    }
});

const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => {
            btn.classList.remove('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');
            btn.classList.add('text-gray-500', 'dark:text-gray-400', 'border-transparent');
        });


        button.classList.remove('text-gray-500', 'dark:text-gray-400', 'border-transparent');
        button.classList.add('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');

        const selectedCategory = button.getAttribute('data-category');
        console.log("Selected Tab Category: ", selectedCategory);

    });
});