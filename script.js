// Fetch travel data and handle search
let travelData = null;

fetch('travel_recommendation_api.json')
  .then(response => response.json())
  .then(data => {
    travelData = data;
  })
  .catch(error => console.error('Error loading travel data:', error));

// Search functionality
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

function searchRecommendations() {
  if (!travelData) return;

  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  let results = [];

  // Check for beach-related keywords
  if (query.includes('beach') || query.includes('beaches')) {
    results = travelData.beaches.map(item => ({
      name: item.name,
      imageUrl: item.imageUrl,
      description: item.description
    }));
  }
  // Check for temple-related keywords
  else if (query.includes('temple') || query.includes('temples')) {
    results = travelData.temples.map(item => ({
      name: item.name,
      imageUrl: item.imageUrl,
      description: item.description
    }));
  }
  // Check for country-related keywords
  else if (query.includes('country') || query.includes('countries')) {
    results = [];
    travelData.countries.forEach(country => {
      country.cities.forEach(city => {
        results.push({
          name: city.name,
          imageUrl: city.imageUrl,
          description: city.description
        });
      });
    });
  }

  displayResults(results);
}

function displayResults(results) {
  searchResults.innerHTML = '';

  if (results.length === 0) {
    searchResults.innerHTML = '<p style="text-align:center;padding:20px;color:#666;">No results found. Try searching for "beach", "temple", or "country".</p>';
    return;
  }

  results.forEach(item => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}">
      <div class="card-content">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    `;
    searchResults.appendChild(card);
  });
}

function clearResults() {
  searchResults.innerHTML = '';
  searchInput.value = '';
}

if (searchBtn) searchBtn.addEventListener('click', searchRecommendations);
if (clearBtn) clearBtn.addEventListener('click', clearResults);

if (searchInput) {
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      searchRecommendations();
    }
  });
}

// Contact form handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    window.location.href = `mailto:info@travelgo.com?subject=Message from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${name} (${email})`;
  });
}
