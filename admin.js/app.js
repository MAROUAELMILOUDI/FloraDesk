const tbody = document.querySelector("#plantsTable tbody");
const tableWrap = document.querySelector("table");
const form = document.querySelector("#plantForm");
const name = document.querySelector("#name");
const sciName = document.querySelector("#sci-name");
const catego = document.querySelector("#plt-catego");
const exhibition = document.querySelector("#exhibition");
const pic = document.querySelector("#picture");
const watering = document.querySelector("#watering");
const quan = document.querySelector("#quan");
const uni = document.querySelector("#uni-price");
const submit = document.querySelector("#submitBtn");
const message = document.querySelector("#message");


let editId = null;

async function loadPlants() {
    message.textContent = "loading...";
    try{
        const res = await fetch("./data/plants.json");
        if(!res.ok){
            throw new Error(`Error ${res.status}`);  
        }
        const data = await res.json();
        const plants = data.plants
        tbody.innerHTML = "";

        for(const plant of plants){
            const tr = document.createElement("tr");
            tr.dataset.id = plant.id;
            for (const value of [plant.name, plant.scientificName]) {
                const td = document.createElement('td');
                td.className = 'px-4 py-3';
                td.textContent = value;
                tr.appendChild(td);
            }
            const actions = document.createElement('td');
            actions.className = 'px-4 py-3 text-right space-x-2';
            actions.innerHTML = `
                <button class="edit bg-slate-600 px-3 py-1 rounded text-xs">Edit</button>
                <button class="delete bg-red-600 px-3 py-1 rounded text-xs">Delete</button>
            `;
            tr.appendChild(actions);
            tbody.appendChild(tr);
        }

        if (plants.length > 0) {
            tableWrap.classList.remove('hidden');
        } else {
            tableWrap.classList.add('hidden');
        }
        message.textContent = '';
    } catch (err) {
        message.textContent = 'Cannot load plants: ' + err.message;
    }
}
loadPlants();
