// создание категории
export function addCategory(categories, name) {
    const newCategory = {
        id: String(Date.now()),
        name: name };
        return [...categories, newCategory];
}

// переименование
export function renameCategory(categories, id, newName) {
    return categories.map(category => {
        if (String(category.id) === String(id)) {
            return {
                ...category,
                name: newName };
        }

        return category;
    });
}

// удаление
export function deleteCategory(categories, links, id) {
    const updatedCategories = categories.filter(
        category => String(category.id) !== String(id));
        const updatedLinks = links.map(link => {
            if (String(link.categoryId || "") === String(id)) {
            return {
                ...link,
                categoryId: "" };
        }

        return link;
    });
    
    return {
        categories: updatedCategories,
        links: updatedLinks };
}
