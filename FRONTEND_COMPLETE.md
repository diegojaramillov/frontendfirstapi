# 📺 Frontend - Series Manager API

## ✅ Proyecto Completado

Se ha creado un **frontend completo, moderno y responsivo** para la API REST de Series con las siguientes características:

---

## 📂 Estructura del Proyecto

```
frontend/
│
├── index.html                      # 🎯 Página principal (SPA)
├── examples.html                   # 📚 Ejemplos de API
│
├── assets/
│   ├── css/
│   │   └── styles.css             # 🎨 Estilos (1000+ líneas)
│   └── js/
│       ├── api.js                 # 🔌 Servicio de API
│       ├── auth.js                # 🔐 Autenticación
│       └── app.js                 # ⚙️ Lógica principal
│
├── .gitignore                      # Git ignore
├── package.json                    # Dependencias (opcional)
├── README.md                       # Documentación
├── CONFIG.md                       # Configuración avanzada
└── QUICKSTART.md                   # Guía rápida
```

---

## 🎨 Características Implementadas

### 1. **Autenticación Completa**
- ✅ Login con JWT
- ✅ Registro de nuevos usuarios
- ✅ Gestión de sesiones
- ✅ Roles (admin/user)
- ✅ LocalStorage para persistencia

### 2. **Interfaz de Usuario**
- ✅ Navbar con navegación responsiva
- ✅ Tema naranja/negro profesional
- ✅ Tipografía Montserrat
- ✅ Diseño totalmente responsivo (mobile-first)
- ✅ Animaciones suaves y transiciones

### 3. **Gestión de Series**
- ✅ Listar todas las series
- ✅ Buscar en tiempo real
- ✅ Ver detalles de serie
- ✅ Crear nueva serie (admin)
- ✅ Editar serie (admin)
- ✅ Eliminar serie (admin)

### 4. **Panel de Administración**
- ✅ Dashboard con estadísticas
- ✅ Gestión completa de series
- ✅ Control de usuarios
- ✅ Acceso solo para admins

### 5. **Experiencia de Usuario**
- ✅ Toast notifications
- ✅ Formularios validados
- ✅ Manejo de errores
- ✅ Estados de carga
- ✅ Mensajes informativos

---

## 🚀 Instrucciones de Uso

### Paso 1: Iniciar el Backend
```powershell
# En la carpeta del repo First-api
$env:DEBUG='0'; python app.py
```

### Paso 2: Iniciar el Frontend
```powershell
# En la carpeta frontend/
python -m http.server 5500
```

### Paso 3: Acceder
```
http://127.0.0.1:5500
```

---

## 📋 Funcionalidades por Rol

### 👤 Usuario Regular
- Ver todas las series
- Buscar series
- Ver detalles
- No puede crear/editar/eliminar

### 👨‍💼 Administrador
- Todas las funciones de usuario +
- Crear nuevas series
- Editar series
- Eliminar series
- Panel de administración
- Ver estadísticas

---

## 🎯 Endpoints Utilizados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/auth/register` | Registrar usuario |
| POST | `/auth/login` | Login usuario |
| GET | `/series` | Obtener todas |
| GET | `/series/<id>` | Obtener por ID |
| POST | `/series` | Crear (admin) |
| PUT | `/series/<id>` | Actualizar (admin) |
| DELETE | `/series/<id>` | Eliminar (admin) |

---

## 🛠️ Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **API**: REST con JWT
- **Almacenamiento**: LocalStorage
- **Fuentes**: Google Fonts (Montserrat)
- **Compatibilidad**: Todos los navegadores modernos

---

## 🎨 Diseño

### Colores
- **Primario**: `#ff9500` (Naranja) - `#ff7200` (Naranja oscuro)
- **Fondo**: `#1a1a1a` (Negro profundo) - `#2d2d2d` (Gris oscuro)
- **Texto**: `#f0f0f0` (Blanco cream)
- **Error**: `#d32f2f` (Rojo)
- **Éxito**: `#388e3c` (Verde)

### Responsividad
- 📱 Mobile: 0 - 480px
- 📱 Tablet: 480px - 768px
- 💻 Desktop: 768px+

---

## 📚 Archivos de Documentación

### README.md
Descripción general, características, requisitos y instrucciones de inicio.

### CONFIG.md
Configuración avanzada, variables de entorno, deployment y troubleshooting.

### QUICKSTART.md
Guía rápida para empezar en 5 minutos.

### examples.html
Ejemplos prácticos de cómo usar la API desde JavaScript.

---

## 🔐 Seguridad

- ✅ Token JWT en localStorage
- ✅ Headers `Authorization: Bearer <token>`
- ✅ Validación de roles en cliente
- ✅ Escape de HTML contra XSS
- ✅ CORS habilitado

---

## 🧪 Testing

Para probar la aplicación:

1. **Registrar usuario**
   - Click "Registrarse"
   - Crear cuenta con rol `user`

2. **Login como usuario**
   - Ver series
   - Buscar series
   - Sin permisos de admin

3. **Login como admin**
   - Usar `admin` / `admin123`
   - Crear/editar/eliminar series
   - Ver panel de admin

---

## 📱 Responsive Breakpoints

```css
Móviles (480px):
- Navbar vertical
- Series en 1 columna
- Modal full-width
- Botones apilados

Tablets (768px):
- Navbar horizontal
- Series en 2 columnas
- Formularios optimizados

Desktop (1200px+):
- Layout completo
- Series en 3+ columnas
- Max-width 1200px
```

---

## 🚀 Deployment

### Netlify
```bash
# Conectar repositorio
# Deploy automático
```

### Vercel
```bash
vercel deploy
```

### Servidor Nginx
```nginx
server {
    listen 80;
    root /var/www/frontendfirstapi/frontend;
    index index.html;
}
```

### GitHub Pages
```bash
git push origin main
```

---

## 🐛 Solucionar Problemas

### "No se puede conectar"
- Verifica que backend esté en `http://127.0.0.1:5000`
- Verifica CORS habilitado
- Abre DevTools → Network para debug

### "Error 401 Unauthorized"
- Token expirado o inválido
- Cierra sesión y vuelve a loguearte

### "Error 403 Forbidden"
- No tienes permisos de admin
- Solicita al administrador una cuenta con rol admin

### "Error CORS"
- Backend debe permitir requests desde `http://127.0.0.1:5500`
- Configura CORS en Flask

---

## 💡 Tips

### Ver Token en Consola
```javascript
console.log(localStorage.getItem('token'))
```

### Limpiar Sesión
```javascript
localStorage.clear()
location.reload()
```

### Cambiar URL de API
En `assets/js/api.js`:
```javascript
const API_BASE_URL = 'http://nueva-url.com:5000';
```

---

## 📊 Estadísticas del Código

- **HTML**: ~200 líneas
- **CSS**: ~1000 líneas
- **JavaScript**: ~800 líneas
- **Total**: ~2000 líneas
- **Sin dependencias externas** ✨

---

## ✨ Mejoras Futuras

- Agregar paginación
- Implementar filtros avanzados
- Agregar más estadísticas
- Refresh tokens automático
- Service workers para offline
- Themes personalizables
- Búsqueda por plataforma

---

## 🤝 Contribuir

Para reportar bugs o sugerir mejoras:
```
https://github.com/diegojaramillov/First-api/issues
```

---

## ✅ Checklist Final

- [x] Estructura de carpetas creada
- [x] HTML con todas las secciones
- [x] CSS responsivo y moderno
- [x] Servicio de API implementado
- [x] Autenticación con JWT
- [x] CRUD de series
- [x] Validación de formularios
- [x] Manejo de errores
- [x] Toast notifications
- [x] Panel de administración
- [x] Búsqueda en tiempo real
- [x] Documentación completa
- [x] Ejemplos de código
- [x] Guía rápida
- [x] Configuración avanzada

---

## 📞 Soporte

- 📖 Documentación: Lee los archivos .md
- 🎨 Ejemplos: Abre `examples.html`
- 🐛 Bugs: Abre una issue en GitHub
- 💬 Preguntas: Contacta al equipo

---

**¡Disfruta el frontend! 🎉**

Construido con ❤️ para gestionar series
