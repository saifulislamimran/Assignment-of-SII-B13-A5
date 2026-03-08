
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');


if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
} else {
    document.documentElement.classList.remove('dark');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}


themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    if (document.documentElement.classList.contains('dark')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.theme = 'dark'; 
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.theme = 'light';
    }
});


const signInForm = document.getElementById('sign-in-form');

signInForm.addEventListener('submit', function(e) {
    e.preventDefault();
    

    alert("Sign In successful! Proceeding to the Issues dashboard...");
    
});