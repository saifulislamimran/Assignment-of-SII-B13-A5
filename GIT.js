const themeToggleBtns = document.querySelectorAll('.theme-toggle');
const themeIcons = document.querySelectorAll('.theme-icon');

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginPage = document.getElementById('login-page');
const dashboardPage = document.getElementById('dashboard-page');

const issuesContainer = document.getElementById('issues-container');
const loadingSpinner = document.getElementById('loading-spinner');
const issueCountElement = document.getElementById('issue-count');
const tabButtons = document.querySelectorAll('.tab-btn');

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin123';

let allIssuesData = []; 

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

const fetchIssues = async () => {
    try {
        issuesContainer.innerHTML = '';
        loadingSpinner.innerHTML = `
            <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-black dark:border-white mb-3"></div>
            <p class="text-gray-500 dark:text-gray-400 text-sm">Loading issues...</p>
        `;
        loadingSpinner.classList.remove('hidden');
        loadingSpinner.classList.add('flex');

        const response = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues');
        const result = await response.json();
        
        allIssuesData = Array.isArray(result) ? result : (result.data || result.issues || []); 

        loadingSpinner.classList.add('hidden');
        loadingSpinner.classList.remove('flex');

        displayIssues(allIssuesData);
    } catch (error) {
        console.error("Error fetching issues:", error);
        loadingSpinner.classList.remove('hidden');
        loadingSpinner.classList.add('flex');
        loadingSpinner.innerHTML = '<p class="text-red-500 dark:text-red-400 font-medium">⚠️ Failed to load issues. Please check your internet or API link.</p>';
    }
};

const displayIssues = (issues) => {
    issuesContainer.innerHTML = '';
    issueCountElement.innerText = issues.length; 

    if(!issues || issues.length === 0){
        issuesContainer.innerHTML = `<div class="col-span-full text-center text-gray-500 dark:text-gray-400 py-10 font-medium border border-gray-200 dark:border-gray-700 rounded-lg">No issues found for this category.</div>`;
        return;
    }

    issues.forEach(issue => {
        const statusLower = issue.status ? issue.status.toLowerCase() : '';
        const borderTopClass = statusLower === 'open' ? 'border-t-[#2da44e]' : 'border-t-[#8250df]'; 
        
        const dateObj = new Date(issue.createdAt);
        const formattedDate = !isNaN(dateObj) ? `${dateObj.getMonth() + 1}/${dateObj.getDate()}/${dateObj.getFullYear()}` : 'N/A';

        const priority = (issue.priority || 'LOW').toUpperCase();
        let priorityColorClass = '';
        if (priority === 'HIGH') {
            priorityColorClass = 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900/30 dark:border-red-800';
        } else if (priority === 'MEDIUM') {
            priorityColorClass = 'text-orange-600 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-900/30 dark:border-orange-800';
        } else { 
            priorityColorClass = 'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-900/30 dark:border-green-800';
        }

        const statusIconSrc = statusLower === 'open' ? './assets/Open-Status.png' : './assets/Closed- Status .png';
        const fallbackIcon = statusLower === 'open' ? 'https://cdn-icons-png.flaticon.com/512/190/190411.png' : 'https://cdn-icons-png.flaticon.com/512/190/190406.png';

        const categoryText = (issue.category || 'BUG').toUpperCase();
        let categoryIcon = 'fa-solid fa-tag';
        let categoryColor = 'text-gray-700 bg-gray-100 border-gray-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600';
        
        if (categoryText === 'BUG') {
            categoryIcon = 'fa-solid fa-bug';
            categoryColor = 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900/30 dark:border-red-800';
        } else if (categoryText === 'ENHANCEMENT') {
            categoryIcon = 'fa-solid fa-wand-magic-sparkles';
            categoryColor = 'text-blue-600 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-900/30 dark:border-blue-800';
        }

        const labelText = (issue.label || 'HELP WANTED').toUpperCase();
        let labelIcon = 'fa-solid fa-hashtag';
        let labelColor = 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:text-indigo-400 dark:bg-indigo-900/30 dark:border-indigo-800';
        
        if (labelText === 'HELP WANTED') {
            labelIcon = 'fa-solid fa-handshake-angle';
            labelColor = 'text-teal-600 bg-teal-50 border-teal-200 dark:text-teal-400 dark:bg-teal-900/30 dark:border-teal-800';
        }

        const card = document.createElement('div');
        card.className = `bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm border border-gray-200 dark:border-gray-700 border-t-4 ${borderTopClass} flex flex-col justify-between transition-all hover:shadow-md cursor-pointer h-full`;

        card.addEventListener('click', () => {
            const issueId = issue._id || issue.id;
            if(issueId) openModal(issueId);
        });
        
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-center mb-3">
                    <img src="${statusIconSrc}" alt="${statusLower}" class="w-5 h-5 object-contain" onerror="this.src='${fallbackIcon}'" />
                    
                    <span class="text-[10px] md:text-[11px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide ${priorityColorClass}">
                        ${priority}
                    </span>
                </div>
                
                <h4 class="font-semibold text-gray-900 dark:text-white text-[16px] leading-snug mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
                    ${issue.title || 'Untitled Issue'}
                </h4>
                
                <p class="text-[13px] text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">
                    ${issue.description || 'No description available for this issue.'}
                </p>
                
                <div class="flex flex-wrap gap-2 text-[11px] font-medium mb-4">
                    <span class="${categoryColor} px-2.5 py-1.5 rounded-md border flex items-center gap-1.5 uppercase tracking-wide">
                        <i class="${categoryIcon} text-[10px]"></i> ${categoryText}
                    </span>
                    <span class="${labelColor} px-2.5 py-1.5 rounded-md border flex items-center gap-1.5 uppercase tracking-wide">
                        <i class="${labelIcon} text-[10px]"></i> ${labelText}
                    </span>
                </div>
            </div>
            
            <div class="mt-auto pt-3 border-t border-gray-100 dark:border-gray-700 text-[12px] text-gray-500 dark:text-gray-400">
                #${issue.id || '0'} by <span class="font-medium text-gray-700 dark:text-gray-300">${issue.author || 'Unknown'}</span> &nbsp;•&nbsp; ${formattedDate}
            </div>
        `;
        
        issuesContainer.appendChild(card);
    });
};

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const enteredUsername = usernameInput.value.trim();
    const enteredPassword = passwordInput.value.trim();

    if (enteredUsername === DEMO_USERNAME && enteredPassword === DEMO_PASSWORD) {
        loginPage.classList.add('hidden');
        dashboardPage.classList.remove('hidden');
        dashboardPage.classList.add('flex');

        fetchIssues();
    } else {
        alert('Invalid credentials! Please use admin / admin123');
    }
});

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => {
            btn.classList.remove('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');
            btn.classList.add('text-gray-500', 'dark:text-gray-400', 'border-transparent');
        });

        button.classList.remove('text-gray-500', 'dark:text-gray-400', 'border-transparent');
        button.classList.add('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');

        const selectedCategory = button.getAttribute('data-category');
        
        if (selectedCategory === 'all') {
            displayIssues(allIssuesData);
        } else {
            const filteredData = allIssuesData.filter(issue => issue.status && issue.status.toLowerCase() === selectedCategory.toLowerCase());
            displayIssues(filteredData);
        }
    });
});

const searchInput = document.getElementById('search-input');

const fetchSearchedIssues = async (searchText) => {
    try {
        issuesContainer.innerHTML = '';
        loadingSpinner.classList.remove('hidden');
        loadingSpinner.classList.add('flex');

        const response = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${searchText}`);
        const result = await response.json();

        const searchedData = Array.isArray(result) ? result : (result.data || result.issues || []); 

        loadingSpinner.classList.add('hidden');
        loadingSpinner.classList.remove('flex');

        displayIssues(searchedData);

        tabButtons.forEach(btn => {
            btn.classList.remove('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');
            btn.classList.add('text-gray-500', 'dark:text-gray-400', 'border-transparent');
            if(btn.getAttribute('data-category') === 'all') {
                btn.classList.remove('text-gray-500', 'dark:text-gray-400', 'border-transparent');
                btn.classList.add('text-black', 'dark:text-white', 'border-black', 'dark:border-white', 'active');
            }
        });

    } catch (error) {
        console.error("Error searching issues:", error);
        loadingSpinner.innerHTML = '<p class="text-red-500 dark:text-red-400 font-medium">⚠️ Failed to search. Try again.</p>';
    }
};

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        const searchText = searchInput.value.trim();
        
        if (searchText) {

            fetchSearchedIssues(searchText);
        } else {

            displayIssues(allIssuesData);
        }
    }
});

const issueModal = document.getElementById('issue-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

const openModal = async (id) => {
    issueModal.classList.remove('hidden');
    issueModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    document.getElementById('modal-title').innerText = "Loading...";
    document.getElementById('modal-status').innerHTML = `<i class="fa-regular fa-circle-dot text-[10px]"></i> LOADING`;
    document.getElementById('modal-author').innerText = "...";
    document.getElementById('modal-date').innerText = "...";
    document.getElementById('modal-tags').innerHTML = "";
    document.getElementById('modal-description').innerText = "Please wait...";
    document.getElementById('modal-assignee').innerText = "...";
    document.getElementById('modal-priority').innerText = "...";

    try {
        const response = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`);
        const result = await response.json();
        const issue = result.data || result || {};

        const dateObj = new Date(issue.createdAt);
        const formattedDate = !isNaN(dateObj) ? `${String(dateObj.getDate()).padStart(2, '0')}/${String(dateObj.getMonth() + 1).padStart(2, '0')}/${dateObj.getFullYear()}` : 'N/A';

        document.getElementById('modal-title').innerText = issue.title || 'Untitled Issue';
        document.getElementById('modal-author').innerText = issue.author || 'Unknown';
        document.getElementById('modal-date').innerText = formattedDate;
        document.getElementById('modal-description').innerText = issue.description || 'No description provided.';
        document.getElementById('modal-assignee').innerText = issue.assignee || 'Unassigned';

        const statusLower = issue.status ? issue.status.toLowerCase() : 'open';
        const statusColor = statusLower === 'open' ? 'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-900/30 dark:border-green-800' : 'text-purple-600 bg-purple-50 border-purple-200 dark:text-purple-400 dark:bg-purple-900/30 dark:border-purple-800';
        const statusIcon = statusLower === 'open' ? 'fa-circle-dot' : 'fa-circle-check';
        
        const modalStatusEl = document.getElementById('modal-status');
        modalStatusEl.className = `px-3 py-1.5 rounded-full text-[12px] font-bold flex items-center gap-1.5 uppercase tracking-wide border ${statusColor}`;
        modalStatusEl.innerHTML = `<i class="fa-regular ${statusIcon} text-[10px]"></i> ${statusLower === 'open' ? 'Opened' : 'Closed'}`;


        document.getElementById('modal-assignee').innerText = issue.assignee || 'Unassigned';

        document.getElementById('modal-assignee').innerText = issue.assignee || 'Unassigned';

        const priority = (issue.priority || 'LOW').toUpperCase();
        const priorityEl = document.getElementById('modal-priority');
        priorityEl.innerText = priority;
        
        if (priority === 'HIGH') {
            priorityEl.className = 'px-2.5 py-1 rounded-md text-[12px] font-bold border text-red-600 bg-red-100 border-red-200 dark:text-red-400 dark:bg-red-900/40 dark:border-red-800';
        } else if (priority === 'MEDIUM') {
            priorityEl.className = 'px-2.5 py-1 rounded-md text-[12px] font-bold border text-orange-600 bg-orange-100 border-orange-200 dark:text-orange-400 dark:bg-orange-900/40 dark:border-orange-800';
        } else {
            priorityEl.className = 'px-2.5 py-1 rounded-md text-[12px] font-bold border text-green-600 bg-green-100 border-green-200 dark:text-green-400 dark:bg-green-900/40 dark:border-green-800';
        }

        const categoryText = (issue.category || 'BUG').toUpperCase();
        let categoryIcon = 'fa-solid fa-tag';
        let categoryColor = 'text-gray-700 bg-gray-100 border-gray-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600';
        if (categoryText === 'BUG') {
            categoryIcon = 'fa-solid fa-bug';
            categoryColor = 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900/30 dark:border-red-800';
        } else if (categoryText === 'ENHANCEMENT') {
            categoryIcon = 'fa-solid fa-wand-magic-sparkles';
            categoryColor = 'text-blue-600 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-900/30 dark:border-blue-800';
        }

        const labelText = (issue.label || 'HELP WANTED').toUpperCase();
        let labelIcon = 'fa-solid fa-hashtag';
        let labelColor = 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:text-indigo-400 dark:bg-indigo-900/30 dark:border-indigo-800';
        if (labelText === 'HELP WANTED') {
            labelIcon = 'fa-solid fa-handshake-angle';
            labelColor = 'text-teal-600 bg-teal-50 border-teal-200 dark:text-teal-400 dark:bg-teal-900/30 dark:border-teal-800';
        }

        document.getElementById('modal-tags').innerHTML = `
            <span class="${categoryColor} px-2.5 py-1.5 rounded-md border flex items-center gap-1.5 uppercase tracking-wide">
                <i class="${categoryIcon} text-[10px]"></i> ${categoryText}
            </span>
            <span class="${labelColor} px-2.5 py-1.5 rounded-md border flex items-center gap-1.5 uppercase tracking-wide">
                <i class="${labelIcon} text-[10px]"></i> ${labelText}
            </span>
        `;

    } catch (error) {
        console.error("Error fetching single issue:", error);
        document.getElementById('modal-description').innerHTML = '<span class="text-red-500 font-medium">Failed to load issue details. Please check your internet connection.</span>';
    }
};

const closeModal = () => {
    issueModal.classList.add('hidden');
    issueModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
};

closeModalBtn.addEventListener('click', closeModal);

issueModal.addEventListener('click', (e) => {
    if (e.target === issueModal) {
        closeModal();
    }
});