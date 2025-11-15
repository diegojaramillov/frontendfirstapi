# Frontend - Series Manager API

Frontend moderno y responsivo para la API REST de gestión de series, construido con HTML5, CSS3 y JavaScript vanilla.

## 🎨 Características

- **Autenticación JWT**: Soporte completo para login y registro de usuarios
- **Gestión de Roles**: Diferentes permisos para administradores y usuarios regulares
- **CRUD Completo**: Crear, leer, actualizar y eliminar series (solo admin)
- **Interfaz Responsiva**: Diseño adaptable a dispositivos móviles y escritorio
- **Tema Naranja/Negro**: Interfaz moderna con colores personalizados
- **Búsqueda en Tiempo Real**: Filtrado instantáneo de series
- **Notificaciones Toast**: Feedback visual para todas las acciones
- **Panel de Administración**: Dashboard especial para administradores

## 📦 Requisitos

- Servidor HTTP (Python, Node.js, etc.)
- Navegador web moderno
- API Backend en `http://127.0.0.1:5000`

## 🚀 Inicio Rápido

### 1. Servir el Frontend

Desde la carpeta `frontend/`:

**Python 3:**
```bash
python -m http.server 5500
```

**Python 2:**
```bash
python -m SimpleHTTPServer 5500
```

**Node.js (http-server):**
```bash
npx http-server -p 5500
```

### 2. Acceder a la Aplicación

Abre tu navegador y ve a:
```
http://127.0.0.1:5500
```

## 📁 Estructura de Carpetas

```
frontend/
├── index.html                 # Página principal
├── assets/
│   ├── css/
│   │   └── styles.css         # Estilos globales
│   └── js/
│       ├── api.js             # Servicio de API
│       ├── auth.js            # Módulo de autenticación
│       └── app.js             # Lógica principal
└── README.md                  # Este archivo
```

## 🔐 Autenticación

### Login
1. Haz clic en el botón "Login" en la navbar
2. Ingresa credenciales
3. Se guardará el token JWT en `localStorage`

### Registro
1. Desde la página de login, haz clic en "Registrarse"
2. Crea una nueva cuenta
3. Los nuevos usuarios obtienen rol `user` por defecto

### Roles
- **admin**: Acceso completo a CRUD y panel de administración
- **user**: Solo puede ver series

## 📋 Uso de la Aplicación

### Usuarios Regulares
- Ver todas las series disponibles
- Buscar series por título, descripción o género
- Ver detalles de cada serie

### Administradores
- Ver todas las series
- Agregar nuevas series
- Editar series existentes
- Eliminar series
- Acceso a panel de administración con estadísticas

## 🛠️ API Endpoints Utilizados

### Autenticación
- `POST /auth/register` - Registrar nuevo usuario
- `POST /auth/login` - Login de usuario

### Series
- `GET /series` - Obtener todas las series
- `GET /series/<id>` - Obtener serie por ID
- `POST /series` - Crear nueva serie (admin)
- `PUT /series/<id>` - Actualizar serie (admin)
- `DELETE /series/<id>` - Eliminar serie (admin)

### Estadísticas
- `GET /series/stats` - Obtener estadísticas (opcional)

## 📱 Responsive Design

El frontend es totalmente responsivo con breakpoints en:
- 768px (tablets)
- 480px (móviles)

## 🎯 Notas de Diseño

### Colores
- **Primario**: Naranja `#ff9500` con gradiente a `#ff7200`
- **Fondo**: Gris oscuro `#1a1a1a` a `#2d2d2d`
- **Texto**: Blanco `#f0f0f0`

### Tipografía
- Fuente: **Montserrat** desde Google Fonts
- Pesos: 400 (normal), 600 (semi-bold), 700 (bold)

### Componentes
- Botones con efecto ripple
- Tarjetas con hover animation
- Modales con backdrop oscuro
- Toast notifications con auto-dismiss
- Formularios validados

## 🔒 Seguridad

- Token JWT almacenado en `localStorage`
- Headers `Authorization: Bearer <token>` en peticiones
- Escape de HTML para prevenir XSS
- Validación de cliente y servidor

## 💾 Almacenamiento Local

El frontend utiliza `localStorage` para guardar:
- `token` - JWT access token
- `username` - Nombre de usuario
- `role` - Rol del usuario (admin/user)
- `user_id` - ID del usuario

## 🐛 Troubleshooting

### Error: "CORS blocked"
Asegúrate que el backend esté configurado para permitir CORS desde `http://127.0.0.1:5500`

### Error: "Conexión rechazada"
Verifica que el backend esté corriendo en `http://127.0.0.1:5000`

### Sesión perdida
Los datos de sesión se guardan en `localStorage`. Limpiar caché del navegador los borrará.

## 📊 Estadísticas

El panel de admin muestra:
- Total de series en la base de datos
- Número de usuarios registrados (si está disponible)

## 🚀 Próximos Pasos Recomendados

- Implementar refresh tokens
- Agregar validación más robusta
- Mejorar manejo de errores
- Agregar más filtros de búsqueda
- Implementar paginación
- Agregar modal de confirmación mejorado

## 📝 Licencia

Este proyecto es de código abierto.

## 👤 Autor

Frontend desarrollado para el repositorio [First-api](https://github.com/diegojaramillov/First-api)
