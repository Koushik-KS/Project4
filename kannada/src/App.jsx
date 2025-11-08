const loginForm = document.getElementById('loginForm');
const searchSection = document.querySelector('.search-section');
const searchBar = document.getElementById('searchBar');
const results = document.getElementById('results');

// Mock data
const data = [
  "ಬೆಂಗಳೂರು",
  "ಮೈಸೂರು",
  "ಹುಬ್ಬಳ್ಳಿ",
  "ಮಂಗಳೂರು",
  "ಶಿವಮೊಗ್ಗ",
  "ಚಿಕ್ಕಮಗಳೂರು"
];

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  // Simple login success
  loginForm.style.display = 'none';
  searchSection.style.display = 'block';
});

searchBar.addEventListener('input', function() {
  const query = searchBar.value.toLowerCase();
  results.innerHTML = '';
  const filtered = data.filter(item => item.toLowerCase().includes(query));
  filtered.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    results.appendChild(li);
  });
});