export function getResults(plants, { search, category, sort }) {
    const term = search.trim().toLowerCase();

    const result = plants.filter((p) => {
        const matchSearch =
            !term ||
            p.name?.toLowerCase().includes(term) ||
            p.scientificName?.toLowerCase().includes(term);
        const matchCategory = category === "tout" || p.category === category;
        return matchSearch && matchCategory;
    });

    switch (sort) {
        case "nom-asc":
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case "nom-dsc":
            result.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case "prix-esc":
            result.sort((a, b) => Number(a.price) - Number(b.price));
            break;
        case "prix-dsc":
            result.sort((a, b) => Number(b.price) - Number(a.price));
            break;
        case "quan-esc":
            result.sort((a, b) => Number(a.quantity) - Number(b.quantity));
            break;
        case "quan-dsc":
            result.sort((a, b) => Number(b.quantity) - Number(a.quantity));
            break;
    }
    return result;
}

export function initControls(plants, render) {
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("filter-category");
    const sortSelect = document.getElementById("sort");

    function update() {
        const results = getResults(plants, {
            search: searchInput.value,
            category: categorySelect.value,
            sort: sortSelect.value,
        });
        render(results, 1); 
    }

    searchInput.addEventListener("input", update);
    categorySelect.addEventListener("change", update);
    sortSelect.addEventListener("change", update);

    update();
}
