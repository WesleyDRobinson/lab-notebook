const API_BASE_URL = 'http://localhost:1337/api';

const headers = {
    'Content-Type': 'application/json'
};

// Notebooks
export const createNotebook = async (title, userId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ title, user_id: userId })
    });
    return response.json();
};

export const getNotebook = async (notebookId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}`);
    return response.json();
};

export const getNotebookWithBlocks = async (notebookId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}/full`);
    return response.json();
};

export const updateNotebook = async (notebookId, title) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ title })
    });
    return response.json();
};

export const deleteNotebook = async (notebookId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}`, {
        method: 'DELETE'
    });
    return response.json();
};

export const getUserNotebooks = async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/notebooks`);
    return response.json();
};

export const reorderBlocks = async (notebookId, orderedBlockIds) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}/blocks/reorder`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ ordered_block_ids: orderedBlockIds })
    });
    return response.json();
};

// Blocks
export const createBlock = async (blockData) => {
    const response = await fetch(`${API_BASE_URL}/blocks`, {
        method: 'POST',
        headers,
        body: JSON.stringify(blockData)
    });
    return response.json();
};

export const updateBlock = async (blockId, content) => {
    const response = await fetch(`${API_BASE_URL}/blocks/${blockId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ content })
    });
    return response.json();
};

export const deleteBlock = async (notebookId, blockId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}/blocks/${blockId}`, {
        method: 'DELETE'
    });
    return response.json();
};

// Versions
export const listBlockVersions = async (blockId) => {
    const response = await fetch(`${API_BASE_URL}/blocks/${blockId}/versions`);
    return response.json();
};

export const getBlockVersion = async (blockId, updatedAt) => {
    const response = await fetch(`${API_BASE_URL}/blocks/${blockId}/versions/${updatedAt}`);
    return response.json();
};

export const restoreBlockVersion = async (blockId, versionNumber) => {
    const response = await fetch(`${API_BASE_URL}/blocks/${blockId}/versions/${versionNumber}/restore`, {
        method: 'POST'
    });
    return response.json();
};

export const listNotebookVersions = async (notebookId) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}/versions`);
    return response.json();
};

export const getNotebookVersion = async (notebookId, versionNumber) => {
    const response = await fetch(`${API_BASE_URL}/notebooks/${notebookId}/versions/${versionNumber}`);
    return response.json();
};