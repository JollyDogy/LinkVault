import {
    loadLinks,
    saveLinks,
    loadCategories,
    saveCategories
} from "./storage.js";

import {
    addLink,
    updateLink,
    deleteLink,
    toggleFavorite,
    filterLinks
} from "./links.js";

import {
    addCategory,
    renameCategory,
    deleteCategory
} from "./categories.js";

import {
    renderLinks,
    renderCategories,
    renderCategoryOptions,
    renderPageTitle,
    renderLinksCount,
    renderEmptyState
} from "./ui.js";

let links = loadLinks();
let categories = loadCategories();

let editingLinkId = null;
let currentView = {
    type: "all",
    categoryId: null };
    
    let searchQuery = "";

// ui
const linkDialog = document.querySelector("#link-dialog");
const linkForm = document.querySelector("#link-form");
const dialogTitle = document.querySelector("#dialog-title");

const addLinkButton = document.querySelector("#add-link-button");
const emptyAddLinkButton = document.querySelector("#empty-add-link-button");
const cancelDialogButton = document.querySelector("#cancel-dialog-button");
const addCategoryButton = document.querySelector("#add-category-button");

const allLinksButton = document.querySelector("#all-links-button");
const favoritesButton = document.querySelector("#favorites-button");
const titleInput = document.querySelector("#link-title");
const urlInput = document.querySelector("#link-url");
const descriptionInput = document.querySelector("#link-description");
const categoryInput = document.querySelector("#link-category");

const searchInput = document.querySelector("#search-input");

function renderApp() {
    const visibleLinks = filterLinks(
        links,
        currentView,
        searchQuery );
        
        renderLinks(visibleLinks, categories);
        renderCategories(categories, currentView, links);
        renderCategoryOptions(categories, categoryInput.value);
        renderLinksCount(visibleLinks.length, links.length);
        renderEmptyState(
            visibleLinks.length,
            links.length,
            currentView,
            searchQuery );
            
            if (currentView.type === "favorites") {
                renderPageTitle("Избранное");
            } else if (currentView.type === "category") {
                const category = categories.find(
                    item => String(item.id) === String(currentView.categoryId));
                    
                    renderPageTitle(category ? category.name : "Категория");
                } else {
                    renderPageTitle("Все ссылки"); }
                    
                    allLinksButton.classList.toggle(
                        "active",
                        currentView.type === "all");
                        favoritesButton.classList.toggle(
                            "active",
                            currentView.type === "favorites");
}

renderApp();

// открытие окна добавления ссылки
function openAddDialog() {
    editingLinkId = null;
    linkForm.reset();
    renderCategoryOptions(categories);
    if (currentView.type === "category") {
        categoryInput.value = currentView.categoryId; }
        dialogTitle.textContent = "Добавить ссылку";
        linkDialog.showModal();
}

addLinkButton.addEventListener("click", openAddDialog);
emptyAddLinkButton.addEventListener("click", openAddDialog);
cancelDialogButton.addEventListener("click", () => {
    linkDialog.close(); });

// cохранение ссылки
linkForm.addEventListener("submit", event => {
    event.preventDefault();
    const linkData = {
        title: titleInput.value.trim(),
        url: urlInput.value.trim(),
        description: descriptionInput.value.trim(),
        categoryId: categoryInput.value };
        
        if (editingLinkId !== null) {
            links = updateLink(links, editingLinkId, linkData);
        } else {
            links = addLink(links, linkData); }
            
            saveLinks(links);
            linkForm.reset();
            editingLinkId = null;
            linkDialog.close();
            renderApp();
});

// обработка кнопок карточек ссылок
document.querySelector("#links-list").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) {
        return; }
        const id = Number(button.dataset.id);

// удаление
if (button.classList.contains("delete-button")) {
    const confirmed = confirm("Удалить эту ссылку?");
    if (!confirmed) {
        return; }
        
        links = deleteLink(links, id);
        saveLinks(links);
        renderApp();
}

// редактирование
if (button.classList.contains("edit-button")) {
    const link = links.find(item => item.id === id);
    if (!link) {
        return; }
        editingLinkId = link.id;
        titleInput.value = link.title;
        urlInput.value = link.url;
        descriptionInput.value = link.description;
        
        renderCategoryOptions(categories, link.categoryId);
        dialogTitle.textContent = "Редактировать ссылку";
        linkDialog.showModal();
}

// тзбранное
if (button.classList.contains("favorite-button")) {
    links = toggleFavorite(links, id);
    saveLinks(links);
    renderApp(); }
});

// переключение на все ссылки
allLinksButton.addEventListener("click", () => {
    currentView = {
        type: "all",
        categoryId: null };
        
        renderApp();
});

// переключение на избранное
favoritesButton.addEventListener("click", () => {
    currentView = {
        type: "favorites",
        categoryId: null };
        
        renderApp();
});

// поиск
searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderApp(); });

// создание категории
addCategoryButton.addEventListener("click", () => {
    const name = prompt("Введите название новой категории:");
    if (name === null) {
        return; }
        
        const trimmedName = name.trim();
        if (!trimmedName) {
            alert("Название категории не может быть пустым.");
            return; }
            
            const alreadyExists = categories.some(
                category => category.name.toLowerCase() === trimmedName.toLowerCase());
                if (alreadyExists) {
                    alert("Такая категория уже существует.");
                    return; }
                    
                    categories = addCategory(categories, trimmedName);
                    saveCategories(categories);
                    renderApp();
});


document.querySelector("#categories-list").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) {
        return; }
        
        const id = button.dataset.id;

// выбор категории
if (button.classList.contains("category-select-button")) {
    currentView = {
        type: "category",
        categoryId: id };
        
        renderApp();
}

// переименование
if (button.classList.contains("edit-category-button")) {
    const category = categories.find(
        item => String(item.id) === String(id));
        
        if (!category) {
            return; }
            
            const newName = prompt(
                "Введите новое название категории:",
                category.name);
                
                if (newName === null) {
                    return;}
                    const trimmedName = newName.trim();
                    if (!trimmedName) {
                        alert("Название категории не может быть пустым.");
                        return; }
                        
                        const alreadyExists = categories.some(
                            item =>
                                String(item.id) !== String(id) &&
                            item.name.toLowerCase() === trimmedName.toLowerCase());
                            
                            if (alreadyExists) {
                                alert("Категория с таким названием уже существует.");
                                return; }
                                
                                categories = renameCategory(categories, id, trimmedName);
                                saveCategories(categories);
                                renderApp();    
}

// удаление
if (button.classList.contains("delete-category-button")) {
    const confirmed = confirm(
        "Удалить категорию? Связанные ссылки останутся без категории.");
        if (!confirmed) {
            return; }
            const result = deleteCategory(categories, links, id);
            categories = result.categories;
            links = result.links;
            saveCategories(categories);
            saveLinks(links);
            
            if (
                currentView.type === "category" &&
                String(currentView.categoryId) === String(id)) 
                {
                    currentView = {
                        type: "all",
                        categoryId: null
                    };
                }
                
                renderApp();
            }
});
