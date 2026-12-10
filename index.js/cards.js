import { initialiser, isCritical } from "./api.js";
import { renderPage } from "./pagination.js";
import { initControls } from "./recherche-filtre.js";

const plants = await initialiser();

initControls(plants, (results, page) => {
    updateKPIs(plants);
    afficherCards(results, page)
});


export async function afficherCards(data, page = 1, perPage = 10) {
    const container = document.getElementById("cards-container");
    const pagination = document.getElementById("pagination");
    container.innerHTML = "";
    if (!data || data.length === 0) {
        container.innerHTML = `
            <div class="col-span-full rounded-xl border border-emerald-200 bg-white py-10 text-center shadow">
                <p class="mt-3 text-lg font-semibold font-serif text-emerald-800">Nothing found!</p>
            </div>
        `;
        pagination.innerHTML = "";
        return;
    }

    const start = (page - 1) * perPage;
    const pageData = data.slice(start, start + perPage);

    pageData.forEach((plant) => {
        const card = document.createElement("div");
        card.className = "relative bg-emerald-800 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition duration-300 shadow-lg hover:shadow-yellow-300";
        card.dataset.price = plant.price;
        card.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-64 object-cover">
            <div class="p-4">
                <h3 class="text-white font-semibold">${plant.name}</h3>
                <p class="text-gray-400 text-sm italic">${plant.scientificName}</p>
                <div class="flex justify-between items-center mt-3">
                    <span class="text-white font-semibold">${plant.price} MAD</span>
                    <span class="text-gray-400 text-sm">${plant.quantity} dans le stock</span>
                </div>
        `;
        if(isCritical(plant)){
            const badge = document.createElement("span");
            badge.textContent = "Stock critique";
            badge.className = "absolute top-2 right-2 rounded-full bg-red-600 px-2 py-0.5 text-xs text-white";
            card.appendChild(badge)
        }
        container.appendChild(card)
    });

    renderPage(data, page, perPage);
}


function updateKPIs(plants) {
    document.getElementById("references").textContent = plants.filter(e => e.quantity >= 1).length;
    document.getElementById("totalQuantity").textContent =
        plants.reduce((sum, p) => sum + Number(p.quantity), 0);
    document.getElementById("totalValue").textContent =
        plants.reduce((sum, p) => sum + Number(p.price) * Number(p.quantity), 0) + " DH";
}


