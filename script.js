const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const sortSelect = document.getElementById('sortSelect');
const resultsContainer = document.getElementById('resultsContainer');

let allResults = []; // Store all fetched results for sorting

//searchButton.addEventListener('click', fetchAndDisplayResults);
//ortSelect.addEventListener('change', sortAndDisplayResults);



async function fetchAndDisplayResults() {
    const searchTerm = searchInput.value.trim();
    if (!searchTerm) return;

    // Replace with your actual API endpoint and parameters
    //const apiUrl = `https://api.example.com/search?q=${searchTerm}`; 

    //const apiUrl = `https://www.omdbapi.com/?apikey=c8c2f7b&s=${searchTerm}`; 

    const apiUrl = `https://www.omdbapi.com/?apikey=c8c2f7b&s=fast`; 

    console.log(resultsContainer)

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        allResults = data.results || []; // Assuming API returns an array in 'results'
        sortAndDisplayResults(); // Display initial sorted (default) results
    } catch (error) {
        console.error('Error fetching data:', error);
        resultsContainer.innerHTML = '<p>Error fetching results. Please try again.</p>';
    }
}

function sortAndDisplayResults() {
    let sortedResults = [...allResults]; // Create a copy to avoid modifying original

    const sortOption = sortSelect.value;
    if (sortOption === 'nameAsc') {
        sortedResults.sort((a, b) => a.name.localeCompare(b.name)); // Assuming 'name' property
    } else if (sortOption === 'nameDesc') {
        sortedResults.sort((a, b) => b.name.localeCompare(a.name));
    }
    // Add more sorting logic here for other options

    displayResults(sortedResults.slice(0, 6)); // Display only the first 6
}

function displayResults(results) {
    resultsContainer.innerHTML = ''; // Clear previous results

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>No results found.</p>';
        return;
    }

    results.forEach(item => {
        const resultDiv = document.createElement('div');
        resultDiv.classList.add('result-item');
        // Customize this based on your API response structure
        resultDiv.innerHTML = `
            <h3>${item.name}</h3> 
            <p>${item.description}</p>
        `;
        resultsContainer.appendChild(resultDiv);
    });
}