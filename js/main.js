import { renderLinks } from "./ui.js";
import { loadLinks, saveLinks } from "./storage.js";

let links = loadLinks();
let editingLinkId = null;

const linkDialog = document.querySelector("#link-dialog");
const linkForm = document.querySelector("#link-form");
const dialogTitle = document.querySelector("#dialog-title");
const addLinkButton = document.querySelector("#add-link-button");
const emptyAddLinkButton = document.querySelector("#empty-add-link-button");
const cancelDialogButton = document.querySelector("#cancel-dialog-button");
const titleInput = document.querySelector("#link-title");
const urlInput = document.querySelector("#link-url");
const descriptionInput = document.querySelector("#link-description");
const categoryInput = document.querySelector("#link-category");


renderLinks(links);
// форма добавления
function openAddDialog() {
    editingLinkId = null;
    linkForm.reset();
    dialogTitle.textContent = "Добавить ссылку";
    linkDialog.showModal();
}

addLinkButton.addEventListener("click", openAddDialog);
emptyAddLinkButton.addEventListener("click", openAddDialog);

cancelDialogButton.addEventListener("click", () => {
    linkDialog.close();
});

// добавление/редактирование ссылки
linkForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const updatedLink = {
        id: editingLinkId ?? Date.now(),
        title: titleInput.value.trim(),
        url: urlInput.value.trim(),
        description: descriptionInput.value.trim(),
        categoryId: categoryInput.value
    };
    if (editingLinkId !== null) {
        const index = links.findIndex(
            (link) => link.id === editingLinkId
        );
        links[index] = updatedLink;
    } else {
        links.push(updatedLink);
    }

    saveLinks(links);
    renderLinks(links);
    linkForm.reset();
    linkDialog.close();
    editingLinkId = null;
});

document.querySelector("#links-list").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const id = Number(button.dataset.id);

    // удаление ссылки
    if (button.classList.contains("delete-button")) {
        links = links.filter((link) => link.id !== id);
        saveLinks(links);
        renderLinks(links);
    }

    // редактирование ссылки
    if (button.classList.contains("edit-button")) {
        const link = links.find((link) => link.id === id);
        if (!link) {
            return;
        }
        editingLinkId = link.id;
        titleInput.value = link.title;
        urlInput.value = link.url;
        descriptionInput.value = link.description;
        categoryInput.value = link.categoryId || "";
        dialogTitle.textContent = "Редактировать ссылку";
        linkDialog.showModal();
    }
});
