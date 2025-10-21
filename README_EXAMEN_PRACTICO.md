# SM2_EXAMEN_PRACTICO

## Nombre del curso
**Móviles II**

## Nombre del alumno
*Sebastian Arce Bracamonte*

## Fecha
**21 de octubre de 2025**

## URL del repositorio Github
[https://github.com/KrCrimson/Acees_Group](https://github.com/KrCrimson/Acees_Group)

## Descripción del Proyecto
Sistema multiplataforma para control de accesos universitarios, gestión de guardias y registro de asistencias, desarrollado con **Flutter** y **Node.js**.

---

## Cumplimiento de historias de usuario por Sprint

### Sprint 1
- **Autenticación de guardias:** Cumple
- **Manejo de roles:** Cumple
- **Logout seguro:** Parcial (solo frontend, no backend)
- **Sesión configurable:** Parcial (no configurable en backend)
- **Cambio de contraseña:** Cumple

### Sprint 2
- **Registrar guardias:** Cumple
- **Activar/desactivar guardias:** Cumple
- **Asignar puntos de control:** Cumple
- **Modificar datos guardias:** Cumple
- **Reportes actividad guardias:** Parcial (reportes básicos, no PDF)

### Sprint 3
- **Conexión BD estudiantes:** Cumple
- **Sincronización datos estudiantes:** Parcial (no automática)
- **Consultar estado estudiante:** Cumple
- **Obtener datos básicos:** Cumple
- **Verificar vigencia matrícula:** Cumple
- **Detectar pulseras NFC:** Parcial (depende de hardware/app)
- **Leer ID único pulsera:** Cumple
- **Asociar ID con estudiante:** Cumple
- **Mostrar detecciones tiempo real:** Parcial (sin WebSocket)
- **Múltiples detecciones:** Cumple
- **Validar ID pulsera:** Cumple
- **Verificar estado activo:** Cumple
- **Mostrar datos estudiante:** Cumple
- **Autorización manual:** Cumple
- **Registrar decisión timestamp:** Cumple
- **Registrar accesos:** Cumple
- **Guardar fecha, hora, datos:** Cumple
- **Distinguir entrada/salida:** Cumple
- **Registrar ubicación:** Cumple
- **Historial completo:** Cumple

### Sprint 4
- **Recopilar datos ML:** Cumple (solo almacenamiento)
- **Analizar patrones flujo:** Parcial (sin análisis estadístico)
- **Predecir horarios pico:** No cumple
- **Sugerir horarios buses:** No cumple
- **Alertas congestión:** No cumple
- **Regresión lineal:** No cumple
- **Clustering:** No cumple
- **Series temporales:** No cumple
- **Entrenar con históricos:** No cumple
- **Actualización semanal modelo:** No cumple

### Sprint 5
- **Dashboard general accesos:** Parcial (datos disponibles, no métricas en tiempo real)
- **Gráficos flujo horarios:** Parcial (datos disponibles, gráficos en frontend)
- **Predicciones modelo ML:** No cumple
- **Reportes eficiencia buses:** No cumple
- **Exportar reportes PDF/Excel:** Parcial (solo datos, exportación externa)
- **Estudiantes más activos:** Parcial (ranking calculable en frontend)
- **Horarios pico ML:** No cumple
- **Precisión modelo ML:** No cumple
- **Uso buses sugerido vs real:** No cumple
- **Comparativo antes/después:** No cumple
- **Sincronización app-servidor:** Parcial (API REST, sin lógica avanzada)
- **Funcionalidad offline:** No cumple (depende del frontend)
- **Web y app mismo servidor:** Cumple
- **Múltiples guardias simultáneos:** Parcial (sin lógica avanzada de concurrencia)
- **Actualizaciones tiempo real:** No cumple

---

## Sugerencias de mejora
- Implementar control de sesión y logout seguro en backend.
- Agregar endpoints para reportes avanzados y exportación directa a PDF/Excel.
- Desarrollar lógica ML y análisis estadístico en backend.
- Añadir WebSocket para actualizaciones en tiempo real.
- Mejorar sincronización y funcionalidad offline.

---

## Evidencia de funcionalidades
*(Agrega aquí capturas de pantalla del APP mostrando las funcionalidades implementadas)*

---

## Compilación y ejecución local
1. Instala Flutter y Node.js en tu equipo.
2. Actualiza Flutter a la versión requerida por el proyecto.
3. Ejecuta el backend con `npm install` y `npm start` en la carpeta `backend`.
4. Ejecuta la app Flutter con `flutter pub get` y `flutter run`.

---

## Contacto docente y verificación
- Compila y ejecuta la app localmente para mostrar la funcionalidad al docente.
- Asegúrate de que el README y el PDF incluyan la URL del repositorio público.
