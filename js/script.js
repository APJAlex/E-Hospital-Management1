// API base URL
const API_BASE = 'http://localhost:3000/api';

// Helper functions for API calls
async function fetchData(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);
    return response.json();
}

async function postData(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    return response.json();
}

// Load data functions
async function loadPatients() {
    return await fetchData('/patients');
}

async function loadDoctors() {
    return await fetchData('/doctors');
}

async function loadAppointments() {
    return await fetchData('/appointments');
}

// Custom popup function
function showPopup(message) {
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.textContent = message;
    document.body.appendChild(popup);
    setTimeout(() => {
        popup.remove();
    }, 3000);
}