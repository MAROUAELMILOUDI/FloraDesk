const STORAGE_KEY = "plants";

async function chargeData() {
    try {
        const response = await fetch("./data/plants.json");
        if (!response.ok) {
            throw new Error("Link introuvable!");
        }
        const data = await response.json();
        const plants = data.plants;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
        return plants;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

function loadFromStorage(){
    try{
        const donnees = localStorage.getItem(STORAGE_KEY);
        return donnees ? JSON.parse(donnees) : [];
    }
    catch(error){
        console.error("Corrupt local storage data: ", error.message);
        localStorage.removeItem(STORAGE_KEY);
        return [];
    }
}

export async function initialiser() {
    const data = await chargeData();
    if (data !== null) {
        return data;
    }
    return loadFromStorage();
}