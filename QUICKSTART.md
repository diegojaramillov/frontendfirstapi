# Guía de Inicio Rápido - Series Manager

## 🚀 Pasos para Empezar

### 1. Verificar que el Backend esté Corriendo

Desde el directorio del backend (`First-api`), ejecuta:

**PowerShell (Windows):**
```powershell
$env:DEBUG='0'; python app.py
```

**Bash/Linux:**
```bash
DEBUG=0 python app.py
```

Deberías ver:
```
 * Running on http://127.0.0.1:5000
```

### 2. Iniciar el Frontend

Desde la carpeta `frontend/`:

**PowerShell (Windows):**
```powershell
python -m http.server 5500
```

**Bash/Linux:**
```bash
python -m http.server 5500
```

Verás:
```
Serving HTTP on 0.0.0.0 port 5500 (http://0.0.0.0:5500/) ...
```

### 3. Abrir la Aplicación

En tu navegador, ve a:
```
http://127.0.0.1:5500
```

## 👤 Crear Usuarios de Prueba

### Opción A: Usar el Frontend

1. Haz clic en "Login"
2. Selecciona "Registrarse"
3. Ingresa credenciales:
   - Usuario: `demo`
   - Contraseña: `demo123`

El nuevo usuario tendrá rol `user`.

### Opción B: Crear Usuario Admin (Backend)

En la terminal del backend, ejecuta:

```bash
python -c "
from app import db
from models.user_model import User
from werkzeug.security import generate_password_hash

user = User(username='admin', password_hash=generate_password_hash('admin123'), role='admin')
db.session.add(user)
db.session.commit()
print('Admin user created: admin / admin123')
"
```

## 🎮 Funcionalidades Principales

### Panel de Usuario (usuario regular)
- ✅ Ver todas las series
- ✅ Buscar series
- ❌ No puede agregar/editar/eliminar

### Panel de Admin
- ✅ Ver todas las series
- ✅ Buscar series
- ✅ Agregar nuevas series
- ✅ Editar series
- ✅ Eliminar series
- ✅ Ver estadísticas

## 📝 Agregar tu Primera Serie

### Si eres Administrador:

1. Inicia sesión como admin
2. Ve a la sección "Series"
3. Haz clic en "+ Agregar Serie"
4. Completa el formulario:
   - **Título**: Breaking Bad
   - **Descripción**: Una serie sobre un maestro de química...
   - **Año**: 2008
   - **Género**: Drama
   - **Calificación**: 9.5
5. Haz clic en "Guardar"

## 🔍 Buscar Series

1. Ve a la sección "Series"
2. Usa el campo de búsqueda para filtrar por:
   - Título
   - Descripción
   - Género

## 🧪 Test E2E Automatizado

El backend incluye un script de prueba:

```bash
python tests/api_e2e.py
```

Este script:
- Crea un usuario `e2e_admin`
- Realiza login
- Crea/edita/elimina una serie

## 🔐 Tokens y Autenticación

Cuando te logueas, ocurre esto:

1. Frontend envía credenciales a `/auth/login`
2. Backend valida y devuelve JWT token
3. Frontend almacena en `localStorage`
4. Cada solicitud incluye el token en el header:
   ```
   Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
   ```

## 🛠️ Solucionar Problemas

### "No se puede conectar a la API"

1. ✅ Backend está corriendo en puerto 5000
2. ✅ Frontend está corriendo en puerto 5500
3. ✅ URL en `assets/js/api.js` es correcta

```javascript
const API_BASE_URL = 'http://127.0.0.1:5000';
```

### "Error de CORS"

El backend debe tener CORS habilitado. En `app.py`:

```python
from flask_cors import CORS
CORS(app)
```

### "Sesión expirada"

1. Abre DevTools (F12)
2. Ve a "Application" → "LocalStorage"
3. Haz clic en la URL
4. Elimina las claves del sitio
5. Recarga la página

## 📊 API Endpoints Referencia Rápida

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Crear usuario | No |
| POST | `/auth/login` | Login | No |
| GET | `/series` | Listar series | Sí |
| GET | `/series/<id>` | Obtener serie | Sí |
| POST | `/series` | Crear serie | Admin |
| PUT | `/series/<id>` | Editar serie | Admin |
| DELETE | `/series/<id>` | Eliminar serie | Admin |

## 💡 Tips y Trucos

### Borrar Token Manualmente

```javascript
// En la consola del navegador (F12)
localStorage.clear()
location.reload()
```

### Ver Token Actual

```javascript
console.log(localStorage.getItem('token'))
```

### Cambiar URL de API

En `assets/js/api.js`, busca y edita:

```javascript
const API_BASE_URL = 'http://tu-nueva-url.com:5000';
```

## 📚 Documentación Completa

- `README.md` - Descripción general y características
- `CONFIG.md` - Configuración avanzada y deployment

## 🐛 Reportar Bugs

Si encuentras problemas, abre un issue en:
```
https://github.com/diegojaramillov/First-api/issues
```

## ✅ Checklist de Verificación

- [ ] Backend ejecutándose en `http://127.0.0.1:5000`
- [ ] Frontend ejecutándose en `http://127.0.0.1:5500`
- [ ] Página carga correctamente
- [ ] Puedo registrar un usuario
- [ ] Puedo hacer login
- [ ] Veo todas las series
- [ ] (Admin) Puedo crear una serie
- [ ] (Admin) Puedo editar una serie
- [ ] (Admin) Puedo eliminar una serie
- [ ] La búsqueda funciona
- [ ] El responsive design funciona en móvil

¡Listo! Ya puedes usar la aplicación. 🎉
