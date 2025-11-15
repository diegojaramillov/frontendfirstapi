/**
 * Main Application Module
 * Handles UI interactions and page flow
 */

let allSeries = [];
let currentEditingSeriesId = null;

/**
 * Show/hide sections
 */
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });

    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.style.display = 'block';
    }

    // Handle specific section logic
    if (sectionId === 'auth') {
        if (!isAuthenticated()) {
            // Reset form when showing auth section
            document.getElementById('authForm').reset();
            isLoginMode = true;
            updateAuthUI();
        } else {
            showToast('Ya estás autenticado', 'warning');
            showSection('home');
        }
    } else if (sectionId === 'series') {
        loadSeries();
    } else if (sectionId === 'admin') {
        if (!isAdmin()) {
            showToast('Acceso denegado', 'error');
            showSection('home');
        } else {
            loadAdminDashboard();
        }
    }
}

/**
 * Update authentication UI
 */
function updateAuthUI() {
    const authTitle = document.getElementById('authTitle');
    const toggleText = document.getElementById('toggleText');
    const toggleLink = document.getElementById('toggleLink');
    const authMode = document.getElementById('authMode');
    const submitBtn = document.querySelector('#authForm button[type="submit"]');

    if (isLoginMode) {
        authTitle.textContent = 'Login';
        toggleText.textContent = '¿No tienes cuenta?';
        toggleLink.textContent = 'Registrarse';
        authMode.value = 'login';
        submitBtn.textContent = 'Entrar';
    } else {
        authTitle.textContent = 'Registro';
        toggleText.textContent = '¿Ya tienes cuenta?';
        toggleLink.textContent = 'Login';
        authMode.value = 'register';
        submitBtn.textContent = 'Registrarse';
    }
}

/**
 * Load and display series
 */
async function loadSeries() {
    const seriesGrid = document.getElementById('seriesGrid');
    seriesGrid.innerHTML = '<p class="loading">Cargando series...</p>';

    try {
        const data = await api.getSeries();
        allSeries = Array.isArray(data) ? data : (data.series || []);

        if (allSeries.length === 0) {
            seriesGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <h3>📭 No hay series disponibles</h3>
                    <p>Sé el primero en agregar una serie.</p>
                </div>
            `;
        } else {
            displaySeries(allSeries);
        }
    } catch (error) {
        seriesGrid.innerHTML = `
            <div class="error" style="grid-column: 1 / -1;">
                <p>Error al cargar las series: ${error.message}</p>
            </div>
        `;
        console.error('Error loading series:', error);
    }
}

/**
 * Display series cards
 */
function displaySeries(series) {
    const seriesGrid = document.getElementById('seriesGrid');
    seriesGrid.innerHTML = '';

    if (series.length === 0) {
        seriesGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h3>🔍 No se encontraron resultados</h3>
                <p>Intenta con otra búsqueda.</p>
            </div>
        `;
        return;
    }

    series.forEach(s => {
        const card = createSeriesCard(s);
        seriesGrid.appendChild(card);
    });
}

/**
 * Create a series card element
 */
function createSeriesCard(series) {
    const card = document.createElement('div');
    card.className = 'series-card';

    const description = series.description || 'Sin descripción disponible';
    const year = series.year || 'N/A';
    const genre = series.genre || 'N/A';
    const rating = series.rating ? parseFloat(series.rating).toFixed(1) : 'N/A';

    card.innerHTML = `
        <div class="series-card-header">
            <h3>${escapeHtml(series.title || 'Sin título')}</h3>
            <span class="year">📅 ${year}</span>
        </div>
        <div class="series-card-body">
            <p>${escapeHtml(description)}</p>
            <div class="series-info">
                <span>🎬 ${escapeHtml(genre)}</span>
                <span>⭐ ${rating}</span>
            </div>
        </div>
        <div class="series-card-footer">
            ${isAdmin() ? `
                <button class="btn-edit" onclick="openEditSeriesModal(${series.id})">✏️ Editar</button>
                <button class="btn-danger" onclick="deleteSeries(${series.id})">🗑️ Eliminar</button>
            ` : ''}
        </div>
    `;

    return card;
}

/**
 * Search series
 */
function handleSeriesSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value;

    const filtered = api.filterSeries(allSeries, query);
    displaySeries(filtered);
}

/**
 * Open modal to add new series
 */
function openAddSeriesModal() {
    if (!isAdmin()) {
        showToast('Solo administradores pueden agregar series', 'error');
        return;
    }

    currentEditingSeriesId = null;
    document.getElementById('modalTitle').textContent = 'Agregar Nueva Serie';
    document.getElementById('seriesForm').reset();
    document.getElementById('seriesId').value = '';
    document.getElementById('seriesModal').style.display = 'flex';
}

/**
 * Open modal to edit series
 */
async function openEditSeriesModal(seriesId) {
    if (!isAdmin()) {
        showToast('Solo administradores pueden editar series', 'error');
        return;
    }

    try {
        const series = await api.getSeriesById(seriesId);
        
        currentEditingSeriesId = seriesId;
        document.getElementById('modalTitle').textContent = 'Editar Serie';
        
        document.getElementById('title').value = series.title || '';
        document.getElementById('description').value = series.description || '';
        document.getElementById('year').value = series.year || '';
        document.getElementById('genre').value = series.genre || '';
        document.getElementById('rating').value = series.rating || '';
        document.getElementById('seriesId').value = seriesId;
        
        document.getElementById('seriesModal').style.display = 'flex';
    } catch (error) {
        showToast('Error al cargar la serie: ' + error.message, 'error');
    }
}

/**
 * Close series modal
 */
function closeSeriesModal() {
    document.getElementById('seriesModal').style.display = 'none';
    document.getElementById('seriesForm').reset();
    currentEditingSeriesId = null;
}

/**
 * Handle series form submission
 */
async function handleSeriesSubmit(event) {
    event.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const year = document.getElementById('year').value;
    const genre = document.getElementById('genre').value.trim();
    const rating = document.getElementById('rating').value;
    const seriesId = document.getElementById('seriesId').value;

    if (!title) {
        showToast('El título es obligatorio', 'error');
        return;
    }

    try {
        const data = {
            title,
            description: description || null,
            year: year ? parseInt(year) : null,
            genre: genre || null,
            rating: rating ? parseFloat(rating) : null
        };

        if (seriesId) {
            // Update existing series
            await api.updateSeries(seriesId, data);
            showToast('Serie actualizada exitosamente', 'success');
        } else {
            // Create new series
            await api.createSeries(data);
            showToast('Serie creada exitosamente', 'success');
        }

        closeSeriesModal();
        loadSeries();
    } catch (error) {
        showToast('Error: ' + error.message, 'error');
        console.error('Error submitting series:', error);
    }
}

/**
 * Delete series
 */
async function deleteSeries(seriesId) {
    if (!isAdmin()) {
        showToast('Solo administradores pueden eliminar series', 'error');
        return;
    }

    if (confirm('¿Estás seguro de que deseas eliminar esta serie?')) {
        try {
            await api.deleteSeries(seriesId);
            showToast('Serie eliminada exitosamente', 'success');
            loadSeries();
        } catch (error) {
            showToast('Error al eliminar la serie: ' + error.message, 'error');
            console.error('Error deleting series:', error);
        }
    }
}

/**
 * Load admin dashboard
 */
async function loadAdminDashboard() {
    if (!isAdmin()) {
        showToast('Acceso denegado', 'error');
        return;
    }

    try {
        // Load series
        const data = await api.getSeries();
        allSeries = Array.isArray(data) ? data : (data.series || []);

        // Update stats
        document.getElementById('totalSeries').textContent = allSeries.length;

        // Try to get statistics
        try {
            const stats = await api.getStatistics();
            // Stats loaded (if available)
        } catch (e) {
            // Stats endpoint may not exist, continue anyway
        }

        // Display admin series list
        const adminSeriesList = document.getElementById('adminSeriesList');
        
        if (allSeries.length === 0) {
            adminSeriesList.innerHTML = '<p class="empty-state">No hay series para administrar</p>';
        } else {
            adminSeriesList.innerHTML = allSeries.map(s => `
                <div class="admin-item">
                    <div>
                        <h4>${escapeHtml(s.title || 'Sin título')}</h4>
                        <p>${escapeHtml(s.description || 'Sin descripción')}</p>
                        <p style="font-size: 0.8rem; color: #999;">
                            Año: ${s.year || 'N/A'} | Género: ${s.genre || 'N/A'} | ⭐ ${s.rating || 'N/A'}
                        </p>
                    </div>
                    <div class="admin-item-actions">
                        <button class="btn-edit" onclick="openEditSeriesModal(${s.id})">✏️ Editar</button>
                        <button class="btn-danger" onclick="deleteSeries(${s.id})">🗑️ Eliminar</button>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        showToast('Error al cargar el panel de administración: ' + error.message, 'error');
        console.error('Error loading admin dashboard:', error);
    }
}

/**
 * Toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Add search listener
 */
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSeriesSearch);
    }

    // Initialize auth
    initAuth();

    // Show home section by default
    showSection('home');
});

// Allow closing modal by clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('seriesModal');
    if (event.target === modal) {
        closeSeriesModal();
    }
});
