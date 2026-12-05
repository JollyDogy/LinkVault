const LINKS_STORAGE_KEY = "linkvault-links";
const CATEGORIES_STORAGE_KEY = "linkvault-categories";

function loadData(key) {
    try {
        const data = localStorage.getItem(key);
        if (data === null) {
            return []; }
        const parsedData = JSON.parse(data);
        return Array.isArray(parsedData) ? parsedData : []; } 
        catch (error) {
        console.error("Ошибка чтения данных:", error);
        return []; }
}

export function loadLinks() {
    return loadData(LINKS_STORAGE_KEY);
}

export function saveLinks(links) {
    localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(links));
}

export function loadCategories() {
    return loadData(CATEGORIES_STORAGE_KEY);
}

export function saveCategories(categories) {
    localStorage.setItem(
        CATEGORIES_STORAGE_KEY,
        JSON.stringify(categories));
}
