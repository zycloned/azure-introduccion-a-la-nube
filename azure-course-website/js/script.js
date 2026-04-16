document.addEventListener('DOMContentLoaded', function() {
    const chapterLinks = document.querySelectorAll('nav a');

    chapterLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetPage = this.getAttribute('href');
            loadPage(targetPage);
        });
    });

    function loadPage(page) {
        const contentArea = document.getElementById('content');
        fetch(page)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.text();
            })
            .then(data => {
                contentArea.innerHTML = data;
            })
            .catch(error => {
                contentArea.innerHTML = '<p>Error loading content. Please try again later.</p>';
                console.error('There was a problem with the fetch operation:', error);
            });
    }
});