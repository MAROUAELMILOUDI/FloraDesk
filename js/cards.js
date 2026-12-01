import { initialiser } from "./api.js";
import { renderPage } from "./pagination.js";

const plants = await initialiser();
afficherCards(plants);


export async function afficherCards(data, page = 1, perPage = 8) {
    const container = document.getElementById("cards-container");
    const pagination = document.getElementById("pagination");
    container.innerHTML = "";
    if (!data || data.length === 0) {
        container.innerHTML = `
            <p class="text-red-500 text-center col-span-full">Nothing found!</p>
        `;
        pagination.innerHTML = "";
        return;
    }

    const start = (page - 1) * perPage;
    const pageData = data.slice(start, start + perPage);

    pageData.forEach((plant) => {
        const card = document.createElement("div");
        card.className = "relative bg-gray-900 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition duration-300 shadow-lg hover:shadow-red-700";
        card.innerHTML = `
            <img src="${plant.image}" alt="${plant.title}" class="w-full h-64 object-cover">
            <button class="favoris absolute right-2 top-2 rounded-full bg-black/30 p-2 text-white hover:text-red-600" data-id="${plant.id}">
                <i class="fa-regular fa-heart"></i>
            </button>
            <div class="p-3">
                <h3 class="font-bold text-sm">${plant.title}</h3>
                <p class="text-gray-400 text-xs mt-2">
                    ${plant.releaseYear} · ${plant.type}
                </p>
            </div>
        `;
        container.appendChild(card)
    });

    renderPage(data, page, perPage);
}
