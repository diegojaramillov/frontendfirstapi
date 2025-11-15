# 🚀 Guía de Desarrollo Local

## Requisitos Previos

- Python 3.8+
- Un navegador web moderno (Chrome, Firefox, Edge)
- Terminal/PowerShell

## ⚡ Inicio Rápido (3 Pasos)

### 1. Terminal 1 - Backend
```powershell
cd C:\Users\406\Downloads\frontendfirstapi
$env:DEBUG='0'; python app.py
```

Espera a ver:
```
 * Running on http://127.0.0.1:5000
```

### 2. Terminal 2 - Frontend
```powershell
cd C:\Users\406\Downloads\frontendfirstapi\frontend
python -m http.server 5500
```

Espera a ver:
```
Serving HTTP on 0.0.0.0 port 5500
```

### 3. Browser - Acceder
```
http://127.0.0.1:5500
```

---

## 📝 Primeros Pasos en la App

### Opción A: Crear Usuario Demo
1. Click en "Login"
2. Click en "Registrarse"
3. Username: `demo`
4. Password: `demo123`
5. Click "Registrarse"
6. Ahora haz login con estas credenciales

### Opción B: Usar Admin (si existe)
1. Click en "Login"
2. Username: `admin`
3. Password: `admin123`
4. Click "Entrar"

### Opción C: Crear Admin desde Backend

En una **tercera terminal**:

```powershell
cd C:\Users\406\Downloads\frontendfirstapi
python
```

```python
from app import db
from models.user_model import User
from werkzeug.security import generate_password_hash

# Crear admin
admin = User(
    username='admin',
    password_hash=generate_password_hash('admin123'),
    role='admin'
)
db.session.add(admin)
db.session.commit()
print('Admin creado: admin / admin123')
exit()
```

---

## 🎮 Funciones Principales

### Como Usuario Regular

#### Ver Series
1. Ve a "Series"
2. Ver todas las series disponibles
3. Busca por título

#### Buscar
1. En "Series", usa el buscador
2. Escribe parte del nombre
3. Los resultados se filtran automáticamente

### Como Administrador

#### Agregar Serie
1. Ve a "Series"
2. Click en "+ Agregar Serie"
3. Completa:
   - Título *
   - Descripción
   - Año
   - Género
   - Calificación
4. Click "Guardar"

#### Editar Serie
1. Ve a "Series"
2. En la tarjeta, click "✏️ Editar"
3. Modifica los campos
4. Click "Guardar"

#### Eliminar Serie
1. Ve a "Series"
2. En la tarjeta, click "🗑️ Eliminar"
3. Confirma la acción

#### Ver Dashboard Admin
1. Ve a "Admin" (solo visible si eres admin)
2. Ve estadísticas
3. Gestiona series desde aquí

---

## 🛠️ Desarrollo y Personalización

### Cambiar URL de API

En `frontend/assets/js/api.js`:

```javascript
// Línea 5
const API_BASE_URL = 'http://127.0.0.1:5000';  // ← Cambiar aquí
```

Ejemplo para producción:
```javascript
const API_BASE_URL = 'https://api.tudominio.com';
```

### Cambiar Colores

En `frontend/assets/css/styles.css`:

```css
/* Busca y reemplaza */
#ff9500    /* Naranja primario */
#ff7200    /* Naranja oscuro */
#1a1a1a    /* Negro fondo */
#2d2d2d    /* Gris oscuro */
```

Ejemplo - Cambiar a azul:
```css
#ff9500 → #2196F3    (Azul)
#ff7200 → #1976D2    (Azul oscuro)
```

### Cambiar Fuente

En `frontend/index.html` (línea 6):
```html
<!-- Cambiar Montserrat por otra fuente de Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;600;700&display=swap" rel="stylesheet">
```

En `frontend/assets/css/styles.css` (línea 8):
```css
font-family: 'Roboto', sans-serif;  /* Cambiar aquí */
```

---

## 🧪 Testing Manual

### Checklist Completo

- [ ] Frontend carga en `http://127.0.0.1:5500`
- [ ] Página principal se ve bien
- [ ] Puedo registrar un usuario
- [ ] Puedo hacer login
- [ ] Como usuario: veo series (botones admin NO aparecen)
- [ ] Como admin: veo series (botones admin APARECEN)
- [ ] Buscar funciona
- [ ] Agregar serie funciona (admin)
- [ ] Editar serie funciona (admin)
- [ ] Eliminar serie funciona (admin)
- [ ] Toast notifications aparecen
- [ ] Responsive design funciona (F12 → mobile)
- [ ] Cierre de sesión funciona
- [ ] LocalStorage se actualiza al loguearse

### Test de Responsive

1. Abre DevTools: F12
2. Click en "Toggle Device Toolbar" (Ctrl + Shift + M)
3. Prueba diferentes dispositivos:
   - iPhone 12
   - iPad
   - Pixel 5
   - Desktop

---

## 🔍 Debugging

### DevTools (F12)

#### Console
```javascript
// Ver token
localStorage.getItem('token')

// Ver usuario actual
localStorage.getItem('username')

// Ver rol
localStorage.getItem('role')

// Limpiar todo
localStorage.clear()
```

#### Network
1. Open DevTools → Network
2. Realiza una acción
3. Ver peticiones HTTP
4. Click en petición → Headers, Response

#### Elements
1. Inspecciona HTML
2. Modifica estilos en tiempo real
3. Debug de estructura

### Errores Comunes

```javascript
// Error: CORS
// Solución: Backend necesita CORS habilitado
// En app.py: from flask_cors import CORS; CORS(app)

// Error: 401 Unauthorized
// Solución: Token inválido o expirado
// Acción: Hacer login nuevamente

// Error: 403 Forbidden
// Solución: Rol insuficiente
// Acción: Necesitas ser admin

// Error: Conexión rechazada
// Solución: Backend no está corriendo
// Acción: Verificar terminal de backend
```

---

## 📊 Estructura del Código

### api.js
```javascript
// APIService class
// - request() → método genérico para peticiones
// - register() → registro de usuario
// - login() → login usuario
// - getSeries() → obtener series
// - createSeries() → crear serie
// - updateSeries() → actualizar serie
// - deleteSeries() → eliminar serie
```

### auth.js
```javascript
// Funciones de autenticación
// - toggleAuthMode() → cambiar entre login/registro
// - handleAuth() → procesar form de auth
// - logout() → cerrar sesión
// - isAuthenticated() → verificar login
// - isAdmin() → verificar si es admin
// - updateNavbar() → actualizar UI según rol
```

### app.js
```javascript
// Lógica principal
// - showSection() → navegar entre secciones
// - loadSeries() → cargar series
// - displaySeries() → mostrar tarjetas
// - handleSeriesSubmit() → guardar serie
// - deleteSeries() → eliminar serie
// - loadAdminDashboard() → dashboard admin
// - showToast() → notificaciones
```

---

## 🚀 Hacer Cambios

### Ejemplo: Cambiar mensaje de bienvenida

En `frontend/assets/js/app.js`, busca:

```javascript
// Línea ~50 (función showSection)
} else if (sectionId === 'home') {
    const homeContent = document.getElementById('home-content');
    homeContent.innerHTML = `
        <h2>Bienvenido a Series Manager</h2>  ← Cambiar aquí
```

Cambiar a:
```javascript
        <h2>Mi App de Series</h2>
```

### Ejemplo: Agregar campo nuevo a la serie

1. En `frontend/index.html`, busca el formulario:
```html
<input type="text" id="year" name="year" min="1900" max="2100">
```

Agregar debajo:
```html
<input type="text" id="plataforma" name="plataforma" placeholder="Netflix, Amazon...">
```

2. En `frontend/assets/js/app.js`, en `handleSeriesSubmit()`:
```javascript
const plataforma = document.getElementById('plataforma').value.trim();

// Agregar a data:
const data = {
    // ... otros campos
    plataforma: plataforma || null
};
```

---

## 📦 Agregar Dependencias (Opcional)

Si quieres agregar librerías:

### Via NPM
```bash
cd frontend
npm init
npm install axios  # Para peticiones HTTP
npm install bootstrap  # Para estilos CSS
```

### Via CDN (más simple)
```html
<!-- En index.html, dentro de <head> -->
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```

---

## 🚀 Optimizaciones

### Minificar CSS
```bash
# Usar online: https://cssminifier.com
# Reemplazar styles.css con versión minificada
```

### Minificar JavaScript
```bash
# Usar online: https://javascript-minifier.com
# Reemplazar archivos .js con versión minificada
```

### Cachear Assets
En `frontend/.htaccess` (Apache):
```apache
<FilesMatch "\.(jpg|jpeg|png|gif|ico|css|js)$">
    Header set Cache-Control "max-age=2592000, public"
</FilesMatch>
```

---

## 🐛 Troubleshooting

| Problema | Causa | Solución |
|----------|-------|----------|
| Página blanca | JS error | F12 → Console → Ver error |
| No carga estilos | Ruta CSS incorrecta | Verificar `<link>` en HTML |
| API no responde | Backend offline | Terminal backend → python app.py |
| CORS error | Backend sin CORS | Agregar `CORS(app)` en app.py |
| Token perdido | Browser caché | F12 → Application → Clear |
| Botones no funcionan | JS error | F12 → Console → Ver error |

---

## 💾 Guardar Cambios

### Git
```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

---

## 📞 Ayuda

### Documentación Incluida
- `README.md` - Overview general
- `CONFIG.md` - Configuración avanzada
- `QUICKSTART.md` - Inicio rápido
- `FRONTEND_COMPLETE.md` - Documentación completa
- `examples.html` - Ejemplos de API

### Online
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript.info](https://javascript.info)
- [CSS Tricks](https://css-tricks.com)
- [Flask Documentation](https://flask.palletsprojects.com)

---

## ✅ Próximos Pasos

1. Prueba toda la funcionalidad
2. Personaliza los colores
3. Modifica el contenido
4. Agrega más campos si necesitas
5. Haz deploy en producción

---

¡Listo para desarrollar! 🎉
