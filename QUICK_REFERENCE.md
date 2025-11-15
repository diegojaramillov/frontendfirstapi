# 🎯 Referencia Rápida - Series Manager Frontend

## ⚡ Quick Links

| Acción | Ubicación | Comando |
|--------|-----------|---------|
| Iniciar Backend | `C:\Users\406\Downloads\frontendfirstapi` | `$env:DEBUG='0'; python app.py` |
| Iniciar Frontend | `frontend/` | `python -m http.server 5500` |
| Acceder | Navegador | `http://127.0.0.1:5500` |

---

## 📁 Archivos Importantes

### Frontend
```
frontend/
├── index.html                 ← Aplicación principal
├── examples.html              ← Ejemplos de API
├── assets/
│   ├── css/styles.css        ← Estilos
│   └── js/
│       ├── api.js            ← Conexión API
│       ├── auth.js           ← Login/Logout
│       └── app.js            ← Lógica principal
└── README.md                  ← Documentación
```

### Documentación
```
├── QUICKSTART.md              ← 5 minutos para empezar
├── DEVELOPMENT.md             ← Desarrollo local
├── FRONTEND_COMPLETE.md       ← Documentación completa
└── FRONTEND_SUMMARY.md        ← Este archivo
```

---

## 🔐 Credenciales de Prueba

### Admin (predeterminado)
```
Username: admin
Password: admin123
```

### Crear Usuario
1. Click "Login"
2. Click "Registrarse"
3. Ingresa datos
4. Click "Registrarse"

---

## 🛠️ API Endpoints

```
POST   /auth/register          Crear usuario
POST   /auth/login             Login
GET    /series                 Listar todas
GET    /series/<id>            Obtener por ID
POST   /series                 Crear (admin)
PUT    /series/<id>            Editar (admin)
DELETE /series/<id>            Eliminar (admin)
```

---

## 🎨 Personalización Rápida

### Cambiar Color Primario
En `assets/css/styles.css`:
```css
#ff9500 → #2196F3  (Azul)
#ff7200 → #1976D2  (Azul oscuro)
```

### Cambiar Fuente
En `index.html`:
```html
family=Montserrat → family=Roboto
```

En `assets/css/styles.css`:
```css
'Montserrat' → 'Roboto'
```

### Cambiar URL API
En `assets/js/api.js`:
```javascript
const API_BASE_URL = 'http://127.0.0.1:5000';
↓
const API_BASE_URL = 'http://tu-url.com:5000';
```

---

## 🔍 Debug

### DevTools (F12)
```javascript
// Console
localStorage.getItem('token')       // Ver token
localStorage.getItem('username')    // Ver usuario
localStorage.clear()                // Limpiar todo
```

### Network Tab
1. F12 → Network
2. Realiza acción
3. Ver peticiones HTTP
4. Click en petición → Headers, Response

---

## ✨ Características

- ✅ Autenticación JWT
- ✅ CRUD de series
- ✅ Control de roles (admin/user)
- ✅ Búsqueda en tiempo real
- ✅ Responsive design
- ✅ Toast notifications
- ✅ Panel de administración
- ✅ Sin dependencias externas

---

## 🚀 Funciones Principales

### Usuario Regular
```
✓ Ver series
✓ Buscar series
✗ Agregar/editar/eliminar
```

### Administrador
```
✓ Ver series
✓ Buscar series
✓ Agregar series
✓ Editar series
✓ Eliminar series
✓ Ver panel admin
```

---

## 📊 Estructura HTML

```html
<nav>              Navegación
<section id="home">        Inicio
<section id="auth">        Login/Registro
<section id="series">      Listado de series
<section id="admin">       Panel admin
<div id="seriesModal">     Modal de agregar/editar
<div id="toast">           Notificaciones
```

---

## 🎯 Flujo de Usuario

```
1. Acceder a http://127.0.0.1:5500
2. Click "Login"
3. Registrarse o usar admin/admin123
4. Ver series
5. (Admin) Crear/editar/eliminar
6. Logout
```

---

## 🐛 Solucionar Problemas

| Problema | Solución |
|----------|----------|
| Página blanca | F12 → Console → Ver errores |
| API no responde | Verificar backend en puerto 5000 |
| CORS error | Agregar `from flask_cors import CORS; CORS(app)` |
| Token perdido | F12 → Application → Clear storage |
| Botones no responden | Verificar conexión a internet |

---

## 📝 Notas

- Token guardado en `localStorage`
- Sin dependencias (Vanilla JS)
- Compatible con todos los navegadores modernos
- Totalmente responsivo
- Producción-ready

---

## 🔗 Enlaces

- GitHub: https://github.com/diegojaramillov/First-api
- Documentación Completa: `FRONTEND_COMPLETE.md`
- Guía Rápida: `QUICKSTART.md`
- Desarrollo: `DEVELOPMENT.md`
- Configuración: `frontend/CONFIG.md`

---

## ✅ Verificar que Todo Funciona

```
□ Backend corriendo en puerto 5000
□ Frontend corriendo en puerto 5500
□ Página carga en navegador
□ Puedo registrar usuario
□ Puedo hacer login
□ Veo todas las series
□ (Admin) Puedo crear serie
□ (Admin) Puedo editar serie
□ (Admin) Puedo eliminar serie
□ Búsqueda funciona
□ Responsive en mobile (F12)
```

---

**¡Todo listo para usar! 🎉**
