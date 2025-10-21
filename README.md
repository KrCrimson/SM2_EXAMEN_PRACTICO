git clone https://github.com/KrCrimson/Acees_Group.git

# 📱 Acees Group - Sistema de Control de Acceso NFC

Sistema completo de control de acceso con tecnología NFC desarrollado en Flutter (MVVM) y Node.js (Express, MongoDB Atlas). Ahora adaptado para despliegue en Vercel.

## 🏗️ Arquitectura del Proyecto

```
Acees_Group/
├── lib/           # App Flutter (Frontend)
├── api/           # Endpoints serverless para Vercel
├── backend/       # Código backend original (legacy)
├── README.md      # Documentación principal
└── ...
```

## 🚀 Despliegue en Vercel

### Producción (Vercel)
- **URL**: https://sm-2-examen-practico.vercel.app/api
- **Documentación**: Este README

### Desarrollo Local
```bash
# Clonar repositorio
git clone https://github.com/KrCrimson/Acees_Group.git
cd Acees_Group

# Instalar dependencias backend (si usas legacy)
cd backend
npm install

# Iniciar app Flutter
cd ..
flutter run
```

## 📋 Características

- Autenticación segura
- Lectura NFC
- Modo offline y sincronización
- Dashboard administrativo
- Gestión de asistencias
- Reportes y estadísticas
- Arquitectura MVVM

## 🛠️ Tecnologías

### Frontend (Flutter)
- MVVM con Provider
- SQLite
- flutter_nfc_kit
- http package

### Backend (Vercel API)
- Node.js (Express adaptado a serverless)
- MongoDB Atlas
- bcrypt

## 📡 API Endpoints

| Método | Endpoint              | Descripción              |
|--------|----------------------|--------------------------|
| GET    | /api/login           | Autenticación            |
| GET    | /api/usuarios        | Listar usuarios          |
| POST   | /api/usuarios        | Crear usuario            |
| GET    | /api/asistencias     | Listar asistencias       |
| POST   | /api/asistencias     | Registrar asistencia     |
| GET    | /api/facultades      | Listar facultades        |
| GET    | /api/escuelas        | Listar escuelas          |
| GET    | /api/externos        | Listar externos          |
| GET    | /api/alumnos         | Listar alumnos           |
| GET    | /api/visitas         | Listar visitas           |

## 🔧 Configuración

### Variables de Entorno (Vercel)
```
MONGODB_URI=mongodb+srv://...
```

### Configuración Flutter
```dart
// lib/config/api_config.dart
static const String _baseUrlProd = 'https://sm-2-examen-practico.vercel.app/api';
static const bool _isProduction = true;
```

## 🚀 Inicio Rápido

1. Clona el repositorio
2. Configura la variable MONGODB_URI en Vercel
3. Inicia la app Flutter: `flutter run`
4. Accede a los endpoints en producción: `https://sm-2-examen-practico.vercel.app/api/...`

---

## 📝 Historias de Usuario y Criterios de Aceptación

### Historia de Usuario: Historial de Inicios de Sesión
Como usuario autenticado,
quiero ver un historial de mis inicios de sesión,
para saber cuándo y desde qué dispositivo accedí a mi cuenta.

**Criterios de Aceptación**
- Al iniciar sesión exitosamente, se registra el usuario, la fecha y hora del inicio, así como la dirección IP desde donde inició sesión.
- En la sección "Historial de inicios de sesión", el usuario puede ver una lista con:
	- Usuario, la Fecha y hora de inicio de sesión
- Los registros se deben mostrar ordenados del más reciente al más antiguo.

### Historia de Usuario: Registro de Asistencias
Como usuario,
quiero registrar mi asistencia mediante NFC,
para que el sistema almacene mi entrada de forma segura y rápida.

**Criterios de Aceptación**
- Al acercar mi dispositivo NFC, se registra la asistencia con fecha, hora y usuario.
- El usuario puede consultar su historial de asistencias.
- El sistema valida que no se dupliquen registros en el mismo día.

### Historia de Usuario: Gestión de Usuarios
Como administrador,
quiero crear y editar usuarios,
para gestionar el acceso y roles dentro del sistema.

**Criterios de Aceptación**
- El administrador puede crear usuarios nuevos con datos básicos.
- Puede editar información y roles de usuarios existentes.
- El sistema valida datos obligatorios y muestra mensajes claros de error.

### Historia de Usuario: Consulta de Facultades y Escuelas
Como usuario,
quiero consultar la lista de facultades y escuelas,
para seleccionar mi unidad académica al registrar asistencias.

**Criterios de Aceptación**
- El sistema muestra la lista completa de facultades y escuelas.
- El usuario puede buscar y filtrar por nombre.

### Historia de Usuario: Consulta de Externos y Alumnos
Como usuario,
quiero consultar datos de externos y alumnos,
para verificar información antes de registrar una asistencia.

**Criterios de Aceptación**
- El sistema permite buscar externos y alumnos por DNI o código.
- Muestra información relevante y actualizada.

---

**Desarrollado por**: Acees Group  
**Tecnología**: Flutter + Node.js + MongoDB  
**Despliegue**: Vercel
