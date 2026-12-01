const API_URL = "https://6b0d84a8895470b8a1606ae2.mockapi.io/api/v1/content";
const STORAGE_KEY = "plants";

async function chargeData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Link introuvable!");
        }
        const plants = await response.json();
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