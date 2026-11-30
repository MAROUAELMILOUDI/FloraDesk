const API_URL = "https://6b0d84a8895470b8a1606ae2.mockapi.io/api/v1/content";

async function chargeData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Link introuvable!");
        }
        const plants = await response.json();
        localStorage.setItem("plants", JSON.stringify(plants));
        return plants;
    } catch (error) {
        console.error(error.message);
        return [];
    }
}

export async function initialiser() {
    const data = await chargeData();
    if (data.length > 0) {
        return data;
    }
    const donnees = localStorage.getItem("plants");
    if (donnees) {
        try {
            return JSON.parse(donnees);
        } catch (error) {
            console.error("Corrupt local storage data");
        }
    }
    return [];
}