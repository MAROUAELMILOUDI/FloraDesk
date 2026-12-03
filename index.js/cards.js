import { initialiser, isCritical } from "./api.js";
import { renderPage } from "./pagination.js";
import { initControls } from "./recherche-filtre.js";

const plants = await initialiser();
updateKPIs(plants);
initControls(plants, afficherCards);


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
        card.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-64 object-cover">
            <div class="p-3">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <h3 class="font-bold text-sm text-white">${plant.name}</h3>
                        <p class="text-gray-400 text-xs italic">${plant.scientificName}</p>
                    </div>
                    <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full whitespace-nowrap">${plant.category}</span>
                </div>
                <p class="text-gray-400 text-xs mt-2 flex items-center gap-3">
                    <span class="flex items-center gap-1">
                        <i class="fa-solid fa-sun text-yellow-500"></i> ${plant.exposition} 
                    </span>
                    <span class="flex items-center gap-1">
                        <i class="fa-solid fa-droplet text-blue-500"></i> ${plant.watering}
                    </span>
                </p>
                <div class="flex items-center justify-between mt-3">
                    <span class="font-bold text-sm text-white">${plant.price} MAD</span>
                    <span class="text-xs text-gray-400">Stock : ${plant.quantity}</span>
                </div>
            </div>
        `;
        if(isCritical(plant)){
            const badge = document.createElement("span");
            badge.textContent = "Critical stock";
            badge.className = "absolute top-2 right-2 rounded-full bg-red-600 px-2 py-0.5 text-xs text-white";
            card.appendChild(badge)
        }
        container.appendChild(card)
    });

    renderPage(data, page, perPage);
}


function updateKPIs(plants) {
    document.getElementById("references").textContent = plants.length;
    document.getElementById("totalQuantity").textContent =
        plants.reduce((sum, p) => sum + Number(p.quantity), 0);
    document.getElementById("totalValue").textContent =
        plants.reduce((sum, p) => sum + Number(p.price) * Number(p.quantity), 0) + " DH";
}