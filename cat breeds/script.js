document.addEventListener('DOMContentLoaded', () => {

    // The 'allBreeds' constant is now loaded from data.js
    // This file is now only for logic that controls the page.

    // --- Featured Breed of the Day Logic ---
    function setFeaturedBreed() {
        // Pick a random breed from the array
        const randomIndex = Math.floor(Math.random() * allBreeds.length);
        const todaysBreed = allBreeds[randomIndex];

        // Get the HTML elements to update
        const featuredImg = document.getElementById('featured-img');
        const featuredName = document.getElementById('featured-name');
        const featuredFact = document.getElementById('featured-fact');
        const featuredLink = document.querySelector('#featured-breed .cta-button');

        // Update the content on the page
        featuredImg.src = todaysBreed.image;
        featuredImg.alt = `A ${todaysBreed.name} cat`;
        featuredName.textContent = todaysBreed.name;
        // Use innerHTML to render the <strong> tag correctly
        featuredFact.<template id="breed-card-template">
            <div class="breed-card">
                <img src="" alt="">
                <div class="card-content">
                    <h3></h3>
                    <p></p>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="card-button">Learn More</a>
                </div>
            </div>
        </template>
        <template id="breed-card-template">
            <div class="breed-card">
                <img src="" alt="">
                <div class="card-content">
                    <h3></h3>
                    <p></p>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="card-button">Learn More</a>
                </div>
            </div>
        </template>
        innerHTML = todaysBreed.fact;
        featuredLink.href = todaysBreed.wikiLink;
    }

    // --- Breed Gallery Logic ---
    function populateBreedGrid() {
        const breedGrid = document.querySelector('.breed-grid');
        const cardTemplate = document.getElementById('breed-card-template');

        if (!breedGrid || !cardTemplate) {
            console.error("Breed grid or card template not found in the DOM.");
            return;
        }
        
        // Clear any existing content
        breedGrid.innerHTML = '';

        allBreeds.forEach(breed => {
            // Clone the template content for each new card
            const cardClone = cardTemplate.content.cloneNode(true);

            // Select elements within the cloned template and populate them
            cardClone.querySelector('img').src = breed.image;
            cardClone.querySelector('img').alt = `A ${breed.name} cat`;
            cardClone.querySelector('h3').textContent = breed.name;
            cardClone.querySelector('p').innerHTML = breed.fact; // Use innerHTML for potential <strong> tags
            cardClone.querySelector('a').href = breed.wikiLink;

            // Add the new card to the grid
            breedGrid.appendChild(cardClone);
        });
    }

    // --- Initialize the Page ---
    setFeaturedBreed();
    populateBreedGrid();
});
