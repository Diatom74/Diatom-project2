
AOS.init();

document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    searchInput.addEventListener('input', function () {
        const searchValue = this.value.toLowerCase();

        portfolioItems.forEach((item) => {
            const title = item.querySelector('h4').textContent.toLowerCase();

            if (title.includes(searchValue)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});