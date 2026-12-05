// создание карточки
export function createLinkCard(link, categories) {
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

// категории
    const category = categories.find(
        item => String(item.id) === String(link.categoryId));
    const categoryLabel = document.createElement("span");
    categoryLabel.classList.add("link-category-label");
    categoryLabel.textContent = category ? category.name : "Без категории";
    card.appendChild(categoryLabel);

    const actions = document.createElement("div");
    actions.classList.add("card-actions");
    const favoriteButton = document.createElement("button");
    favoriteButton.textContent = link.isFavorite ? "★ В избранном" : "☆ В избранное";
    favoriteButton.classList.add("favorite-button");
    favoriteButton.dataset.id = link.id;
    if (link.isFavorite) {
        favoriteButton.classList.add("is-favorite"); }
    const editButton = document.createElement("button");
    editButton.textContent = "Редактировать";
    editButton.classList.add("edit-button");
    editButton.dataset.id = link.id;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";
    deleteButton.classList.add("delete-button");
    deleteButton.dataset.id = link.id;
    
    actions.appendChild(favoriteButton);
    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(url);
    card.appendChild(actions);

    return card;
}

// список сылок
export function renderLinks(links, categories) {
    const linksList = document.querySelector("#links-list");
    linksList.replaceChildren();
    links.forEach(link => {
        const card = createLinkCard(link, categories);
        linksList.appendChild(card); });
}

// категории в боковой панели
export function renderCategories(categories, currentView, links) {
    const categoriesList = document.querySelector("#categories-list");
    categoriesList.replaceChildren();
    categories.forEach(category => {
        const item = document.createElement("div");
        item.classList.add("category-item");
        const selectButton = document.createElement("button");
        selectButton.textContent = category.name;
        selectButton.classList.add("category-select-button");
        selectButton.dataset.id = category.id;

        if (
            currentView.type === "category" &&
            String(currentView.categoryId) === String(category.id)) 
            {
            selectButton.classList.add("active");
        }
        const count = links.filter(
            link => String(link.categoryId || "") === String(category.id)).length;

        const countLabel = document.createElement("span");
        countLabel.classList.add("category-count");
        countLabel.textContent = count;
        const editButton = document.createElement("button");
        editButton.textContent = "✎";
        editButton.classList.add("edit-category-button");
        editButton.dataset.id = category.id;
        editButton.title = "Переименовать категорию";
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.classList.add("delete-category-button");
        deleteButton.dataset.id = category.id;
        deleteButton.title = "Удалить категорию";

        item.appendChild(selectButton);
        item.appendChild(countLabel);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        categoriesList.appendChild(item);
    });
}

// Заполнение списка
export function renderCategoryOptions(categories, selectedId = "") {
    const categorySelect = document.querySelector("#link-category");
    categorySelect.replaceChildren();
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Без категории";
    categorySelect.appendChild(defaultOption);
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category.id;
        option.textContent = category.name;
        categorySelect.appendChild(option); });
        
        categorySelect.value = selectedId || "";
}

// обновление заголовка страницы
export function renderPageTitle(title) {
    document.querySelector("#page-title").textContent = title;
}

// обновление счётчика ссылок
export function renderLinksCount(visibleCount, totalCount) {
    const countElement = document.querySelector("#links-count");
    if (visibleCount === totalCount) {
        countElement.textContent = `Всего ссылок: ${totalCount}`;
    } else {
        countElement.textContent =
        `Показано: ${visibleCount} из ${totalCount}`; }
}

// отображение пустого состояния
export function renderEmptyState(visibleCount, totalCount, view, searchQuery) {
    const emptyState = document.querySelector("#empty-state");
    const title = emptyState.querySelector("h3");
    const description = emptyState.querySelector("p");
    const addButton = document.querySelector("#empty-add-link-button");
    emptyState.hidden = visibleCount > 0;
    
    if (visibleCount > 0) {
        return;
    }
    if (searchQuery.trim()) {
        title.textContent = "Ничего не найдено";
        description.textContent = "Попробуйте изменить поисковый запрос.";
        addButton.hidden = true;
    } else if (view.type === "favorites") {
        title.textContent = "Избранное пока пусто";
        description.textContent = "Добавляйте ссылки в избранное с помощью кнопки со звездой.";
        addButton.hidden = true;
    } else if (view.type === "category") {
        title.textContent = "Категория пока пуста";
        description.textContent = "Добавьте ссылку или выберите другую категорию.";
        addButton.hidden = false;
    } else if (totalCount === 0) {
        title.textContent = "Здесь пока пусто";
        description.textContent = "Добавьте свою первую ссылку в библиотеку.";
        addButton.hidden = false;
    } else {
        title.textContent = "Здесь пока пусто";
        description.textContent = "В этом разделе пока нет ссылок.";
        addButton.hidden = false; }
}
