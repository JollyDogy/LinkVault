export function createLinkCard(link) {
    const card = document.createElement("div");
    card.classList.add("link-card");

    const title = document.createElement("h3");
    title.textContent = link.title;

    const description = document.createElement("p");
    description.textContent = link.description;

    const url = document.createElement("a");
    url.href = link.url;
    url.textContent = "Открыть сайт";
    url.target = "_blank";
    url.rel = "noopener noreferrer";

    // Кнопка редактирования
    const editButton = document.createElement("button");
    editButton.textContent = "Редактировать";
    editButton.classList.add("edit-button");
    editButton.dataset.id = link.id;

    // Кнопка удаления
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";
    deleteButton.classList.add("delete-button");
    deleteButton.dataset.id = link.id;

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(url);
    const actions = document.createElement("div");
    actions.classList.add("card-actions");
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    card.appendChild(actions);

    return card;
}

export function renderLinks(links) {
    const linksList = document.querySelector("#links-list");
    linksList.replaceChildren();
    links.forEach((link) => {
        const card = createLinkCard(link);
        linksList.appendChild(card);
    });
}
