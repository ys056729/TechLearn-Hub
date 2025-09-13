document.addEventListener('DOMContentLoaded', () => {

    // 1. Hero CTA Button
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            // In a real site, this would scroll to the courses section or go to a new page.
            alert('Navigating to the courses section!');
        });
    }

    // 2. Category Card Clicks
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            alert(`You clicked on the ${category} category. Loading courses...`);
        });
    });

    // 3. Course Card Clicks
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('click', () => {
            const courseTitle = card.querySelector('h3').textContent;
            alert(`You are interested in the "${courseTitle}" course!`);
        });
    });

});