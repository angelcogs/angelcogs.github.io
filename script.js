// Light/Dark Mode Toggle with localStorage
const toggleButton = document.getElementById('mode-toggle');
const body = document.body;

// Load saved mode from localStorage
const savedMode = localStorage.getItem('theme');
if (savedMode) {
    body.classList.add(savedMode);
}

// Toggle mode on button click
toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark');
    // Save the current mode to localStorage
    const currentMode = body.classList.contains('dark') ? 'dark' : '';
    localStorage.setItem('theme', currentMode);
});