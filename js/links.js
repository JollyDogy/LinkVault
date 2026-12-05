// добавление ссылки
export function addLink(links, linkData) {
    const newLink = {
        id: Date.now(),
        title: linkData.title,
        url: linkData.url,
        description: linkData.description,
        categoryId: linkData.categoryId,
        isFavorite: false };

    return [...links, newLink];
}

// редактирование
export function updateLink(links, id, updatedData) {
    return links.map(link => {
        if (link.id === id) {
            return {
                ...link,
                ...updatedData,
                id: link.id };
        }

        return link;
    });
}

// удаление
export function deleteLink(links, id) {
    return links.filter(link => link.id !== id);
}

// добавление/удаление из избранного
export function toggleFavorite(links, id) {
    return links.map(link => {
        if (link.id === id) {
            return {
                ...link,
                isFavorite: !link.isFavorite };
        }

        return link;
    });
}

// поиск
export function filterLinks(links, view, searchQuery) {
    let result = [...links];
    if (view.type === "favorites") {
        result = result.filter(link => link.isFavorite); }
        if (view.type === "category") {
        result = result.filter(
            link => String(link.categoryId || "") === String(view.categoryId) ); }
            const query = searchQuery.trim().toLowerCase();
            if (query) {
                result = result.filter(link =>
                    link.title.toLowerCase().includes(query) ||
                    link.url.toLowerCase().includes(query) ); }

    return result;
}
