const STORAGE_KEY = "plants";
const JSON_URL = "./data/plants.json";


export function getPlants() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Corrupt local storage data:", error.message);
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

function setPlants(plants) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
}

export async function initialiser() {
    if (localStorage.getItem(STORAGE_KEY)) {
        return getPlants();
    }
    try {
        const response = await fetch(JSON_URL);
        if (!response.ok) {
            throw new Error(`Error ${response.status}`);
        }
        const data = await response.json();
        setPlants(data.plants);
        return data.plants;
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

export function addPlant(plant) {
    const plants = getPlants();
    const newPlant = { id: Date.now(), ...plant };
    plants.push(newPlant);
    setPlants(plants);
    return newPlant;
}


export function updatePlant(id, changes) {
    const plants = getPlants().map(p =>
        String(p.id) === String(id) ? { ...p, ...changes } : p
    );
    setPlants(plants);
}

export function deletePlant(id) {
    const plants = getPlants().filter(p => String(p.id) !== String(id));
    setPlants(plants);
}

export function getPlantById(id) {
    return getPlants().find(p => String(p.id) === String(id));
}

export function isCritical(plant){
    return plant.quantity <= 5;
}


