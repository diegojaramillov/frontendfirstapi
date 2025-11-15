# Configuration Guide - Series Manager Frontend

## Configuración de la Aplicación

### URL de la API

La aplicación está configurada para conectarse a:
```
http://127.0.0.1:5000
```

Si necesitas cambiar esta URL, edita el archivo `assets/js/api.js`:

```javascript
const API_BASE_URL = 'http://127.0.0.1:5000';
```

Reemplázala con tu URL de backend:
```javascript
const API_BASE_URL = 'http://tu-dominio.com/api';
```

### LocalStorage Keys

Las claves utilizadas en `localStorage` son:
- `token` - JWT token del usuario
- `username` - Nombre de usuario
- `role` - Rol del usuario (admin/user)
- `user_id` - ID del usuario

### Colores Personalizados

Para cambiar los colores, edita `assets/css/styles.css`:

**Color Primario (Naranja):**
```css
/* Cambiar #ff9500 por tu color */
background: linear-gradient(135deg, #tu_color 0%, #otro_color 100%);
```

**Color de Fondo:**
```css
/* Cambiar #1a1a1a por tu color */
background: linear-gradient(135deg, #tu_color 0%, #otro_color 100%);
```

### Fuentes

La aplicación utiliza "Montserrat" desde Google Fonts. Para usar otra fuente:

1. En `index.html`, reemplaza:
```html
<link href="https://fonts.googleapis.com/css2?family=TuFuente:wght@400;600;700&display=swap" rel="stylesheet">
```

2. En `assets/css/styles.css`, reemplaza:
```css
font-family: 'TuFuente', sans-serif;
```

### Puertos

- **Frontend**: http://127.0.0.1:5500 (servidor local)
- **Backend API**: http://127.0.0.1:5000

## Deployment

### Producción

Para desplegar en producción:

1. **Cambiar URL de API:**
   ```javascript
   const API_BASE_URL = 'https://tu-api-produccion.com';
   ```

2. **Usar HTTPS:**
   - El frontend debe servirse por HTTPS
   - La API debe tener SSL/TLS configurado

3. **CORS:**
   - Asegúrate que la API permite solicitudes desde tu dominio

4. **Minificar Assets:**
   - Minifica CSS y JavaScript
   - Comprime imágenes

### Ejemplos de Deployment

**Vercel:**
```bash
vercel deploy
```

**Netlify:**
- Conecta tu repositorio
- Deploy automático

**GitHub Pages:**
```bash
git push origin main
```
(Requiere configuración especial para CORS)

**Servidor Web (Nginx):**
```nginx
server {
    listen 80;
    server_name tu-dominio.com;
    root /var/www/frontendfirstapi/frontend;
    index index.html;
    
    location / {
        try_files $uri /index.html;
    }
}
```

## Variables de Entorno

Si deseas usar variables de entorno, crea un archivo `config.js`:

```javascript
// config.js
const config = {
    API_BASE_URL: process.env.REACT_APP_API_URL || 'http://127.0.0.1:5000',
    DEBUG: process.env.NODE_ENV === 'development'
};
```

Luego usa en `api.js`:
```javascript
const API_BASE_URL = config.API_BASE_URL;
```

## Seguridad

### Headers de Seguridad (en servidor)

```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "DENY";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

### CORS

El backend debe permitir:
```python
# Si usas Flask
CORS(app, 
    resources={r"/api/*": {"origins": "http://127.0.0.1:5500"}},
    supports_credentials=True)
```

### JWT

- Token se almacena en `localStorage` (inseguro para datos sensibles)
- Para mayor seguridad, considera usar HttpOnly cookies
- Implementa refresh tokens con vencimiento

## Debugging

### Habilitar Logs

En `assets/js/api.js`, los errores ya se loguean:

```javascript
console.error('API Error:', error);
```

### Inspeccionar LocalStorage

En DevTools del navegador:
```javascript
// Ver todo
localStorage

// Ver token específico
localStorage.getItem('token')
```

### Network Tab

1. Abre DevTools (F12)
2. Ir a la tab "Network"
3. Realiza acciones en la app
4. Verifica las peticiones HTTP

## Performance

### Optimizaciones Implementadas

- CSS/JS cargados en orden correcto
- Sin dependencias externas (vanilla JS)
- Estilos globales con cascade
- Lazy loading de imágenes (posible)

### Mejoras Futuras

- Service Workers para offline support
- Compresión gzip
- Caché de assets
- Lazy loading de componentes

## Testing

### Test Manual

1. Crear usuario con rol `user`
2. Crear usuario con rol `admin`
3. Verificar permisos diferenciados
4. Probar CRUD completo
5. Probar búsqueda
6. Probar responsive design

### Test Automatizado

Considera agregar:
- Jest para unit tests
- Cypress para E2E tests
- Testing Library para componentes

## Troubleshooting

| Problema | Solución |
|----------|----------|
| CORS error | Configurar CORS en backend |
| 401 Unauthorized | Token expirado o inválido |
| 403 Forbidden | Rol insuficiente |
| Sesión perdida | Verificar localStorage |
| API no responde | Verificar URL y puerto |

## Contacto & Soporte

Para issues, contacta al equipo de desarrollo del repositorio [First-api](https://github.com/diegojaramillov/First-api)
