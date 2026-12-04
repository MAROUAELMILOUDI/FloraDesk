import { initialiser, getPlants, addPlant, updatePlant, deletePlant, getPlantById, isCritical } from "../index.js/api.js";

const tbody = document.querySelector("#plantsTable tbody");
const tableWrap = document.querySelector("#table");
const form = document.querySelector("#plantForm");
const nameInput = document.querySelector("#name");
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

const regexName = /^[A-Za-zÀ-ÿ' -]{5,20}$/;
const regexNumber = /^\d+$/;
const regexPrice = /^\d+([.,]\d{1,2})?$/;
const regexUrl = /^$|^https?:\/\/\S+$/;


function isForm(){
    if(!regexName.test(nameInput.value.trim())){
        message.textContent = "Nom invalid (5 à 20 lettres)";
        return false;
    }
    if(!regexName.test(sciName.value.trim())){
        message.textContent = "Nom scientifique invalid (5 à 20 lettres)";
        return false;
    }
    if(!regexNumber.test(quan.value)){
        message.textContent = "Quantité ne peut pas étre negative";
        return false;
    }
    if(!regexPrice.test(uni.value)){
        message.textContent = "Prix invalid";
        return false;
    }
    if(!regexUrl.test(pic.value.trim())){
        message.textContent = "URL image invalid(or leave it empty)";
        return false;
    }
    return true;
}

async function loadPlants() {
    message.textContent = "chargement...";
    try{
        await initialiser();
        const plants = getPlants();
        tbody.innerHTML = "";

        for(const plant of plants){
            const tr = document.createElement("tr");
            tr.dataset.id = plant.id;
            for (const value of [plant.name, plant.scientificName]) {
                const td = document.createElement('td');
                td.className = 'px-4 py-3 text-white';
                td.textContent = value;
                tr.appendChild(td);
            }
            if(isCritical(plant)){
                const badge = document.createElement("span");
                badge.textContent = "Stock critique";
                badge.className = "ml-2 whitespace-nowrap rounded-full bg-red-600 px-2 py-0.5 text-xs text-white";
                tr.firstChild.appendChild(badge)
            }
            const actions = document.createElement('td');
            actions.className = 'px-4 py-3 text-right space-x-2';
            actions.innerHTML = `
                <button class="edit bg-amber-50 px-3 py-1 rounded text-xs">Modifier</button>
                <button class="delete bg-yellow-300 px-3 py-1 rounded text-xs">Supprimer</button>
            `;
            tr.appendChild(actions);
            tbody.prepend(tr);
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


async function savePlants(e) {
    e.preventDefault();
    if(!isForm()) return
    const successText = editId ? "plante modifié" : "plante ajouter";
    const plant = {
        name: nameInput.value.trim(),
        scientificName: sciName.value.trim(),
        category: catego.value,
        exposition: exhibition.value,
        watering: watering.value,
        quantity: Number(quan.value),
        price: Number(uni.value),
        image: pic.value
    };

    try{
        if (editId) {
            updatePlant(editId, plant);
        } else {
            addPlant(plant);
        }
        form.reset();
        editId = null;
        submit.textContent = "Ajoute une plante";
        await loadPlants();
        message.textContent = successText;
    }
    catch(err){
        message.textContent = "Failed to save: " + err.message;
    }
}
form.addEventListener("submit", savePlants);

tbody.addEventListener('click', async (e) => {
    const tr = e.target.closest('tr');
    if (!tr) return;
    const id = tr.dataset.id;

    if (e.target.classList.contains('edit')) {
        const plant = getPlantById(id);        
        nameInput.value = plant.name || '';
        sciName.value = plant.scientificName || ''; 
        catego.value = plant.category || '';
        exhibition.value = plant.exposition || '';
        watering.value = plant.watering || '';
        quan.value = plant.quantity ?? '';
        uni.value = plant.price ?? '';
        pic.value = plant.image || '';
        editId = id;
        submit.textContent = 'Save';
        nameInput.focus();
    }

    if (e.target.classList.contains('delete')) {
        if (!confirm('Delete this plant?')) return;
        try {
            deletePlant(id);           
            if (id === editId) {
                editId = null;
                form.reset();
                submit.textContent = 'Ajouter une plante';
            }
            await loadPlants();
            message.textContent = 'plante supprimer';
        } catch (err) {
            message.textContent = 'Failed to delete: ' + err.message;
        }
    }
});