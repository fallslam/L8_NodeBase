async function loadData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        result.data = await response.json();
        result.isLoading = false;
        
    } catch (error) {
        result.error = error.message;
        result.isLoading = false;
    }
    
    return result;
}

module.exports = {
    loadData
};