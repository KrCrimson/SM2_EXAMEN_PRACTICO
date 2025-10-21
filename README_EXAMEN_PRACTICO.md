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


## Historias de Usuario por Sprint

### Sprint 1

#### Historia de Usuario: Autenticación de guardias
Como guardia,
quiero iniciar sesión con usuario y contraseña,
para acceder al sistema de control de accesos.

**Criterios de Aceptación**
- El guardia puede ingresar sus credenciales y acceder si son válidas.
- Se valida el rol y se muestra la interfaz correspondiente.

#### Historia de Usuario: Manejo de roles
Como administrador,
quiero distinguir entre guardias y administradores,
para asignar permisos y funcionalidades específicas.

**Criterios de Aceptación**
- El sistema muestra diferentes opciones según el rol.
- Los administradores pueden acceder a la gestión avanzada.

#### Historia de Usuario: Logout seguro
Como usuario,
quiero cerrar sesión de forma segura,
para proteger mi cuenta y datos personales.

**Criterios de Aceptación**
- El usuario puede cerrar sesión desde cualquier pantalla.
- La sesión se elimina correctamente en frontend y backend.

#### Historia de Usuario: Sesión configurable
Como usuario,
quiero que la sesión tenga un tiempo configurable,
para mayor seguridad y control de acceso.

**Criterios de Aceptación**
- El sistema permite definir el tiempo de expiración de sesión.
- Se notifica al usuario antes de cerrar sesión automáticamente.

#### Historia de Usuario: Cambio de contraseña
Como usuario,
quiero cambiar mi contraseña periódicamente,
para mantener mi cuenta segura.

**Criterios de Aceptación**
- El usuario puede cambiar su contraseña desde el perfil.
- Se valida la contraseña anterior y la nueva.

---

### Sprint 2

#### Historia de Usuario: Registrar guardias
Como administrador,
quiero registrar nuevos guardias,
para ampliar el equipo de seguridad.

**Criterios de Aceptación**
- El administrador puede crear guardias con datos básicos.
- Se valida la información antes de guardar.

#### Historia de Usuario: Activar/desactivar guardias
Como administrador,
quiero activar o desactivar guardias,
para controlar el acceso al sistema.

**Criterios de Aceptación**
- El administrador puede cambiar el estado de los guardias.
- Los guardias desactivados no pueden iniciar sesión.

#### Historia de Usuario: Asignar puntos de control
Como administrador,
quiero asignar puntos de control a los guardias,
para organizar la cobertura de accesos.

**Criterios de Aceptación**
- El administrador puede seleccionar puntos de control y asignarlos.
- El sistema muestra la asignación actualizada.

#### Historia de Usuario: Modificar datos guardias
Como administrador,
quiero modificar los datos de los guardias,
para mantener la información actualizada.

**Criterios de Aceptación**
- El administrador puede editar datos y roles de guardias.
- Se valida la información antes de guardar cambios.

#### Historia de Usuario: Reportes actividad guardias
Como administrador,
quiero ver reportes de actividad de los guardias,
para supervisar el desempeño y detectar incidencias.

**Criterios de Aceptación**
- El sistema muestra reportes con fechas, horarios y acciones realizadas.
- Se pueden filtrar los reportes por guardia y periodo.

---

### Sprint 3

#### Historia de Usuario: Conexión BD estudiantes
Como usuario,
quiero que el sistema se conecte a la base de datos de estudiantes,
para validar datos y registrar asistencias.

**Criterios de Aceptación**
- El sistema consulta la BD y valida la existencia del estudiante.
- Se muestra información relevante en la interfaz.

#### Historia de Usuario: Sincronización datos estudiantes
Como usuario,
quiero que los datos de estudiantes se sincronicen automáticamente,
para mantener la información actualizada.

**Criterios de Aceptación**
- El sistema sincroniza los datos con la BD central.
- Se notifica al usuario en caso de cambios o errores.

#### Historia de Usuario: Consultar estado estudiante
Como usuario,
quiero consultar el estado de un estudiante,
para verificar si está activo o inactivo.

**Criterios de Aceptación**
- El sistema muestra el estado actual del estudiante.
- Solo los estudiantes activos pueden registrar asistencias.

#### Historia de Usuario: Obtener datos básicos
Como usuario,
quiero ver los datos básicos del estudiante,
para confirmar identidad y carrera.

**Criterios de Aceptación**
- Se muestran ID, nombre y carrera del estudiante.
- El usuario puede buscar por nombre o código.

#### Historia de Usuario: Verificar vigencia matrícula
Como usuario,
quiero verificar la vigencia de la matrícula,
para autorizar el registro de asistencia.

**Criterios de Aceptación**
- El sistema valida la vigencia antes de registrar asistencia.
- Se notifica si la matrícula está vencida.

#### Historia de Usuario: Detectar pulseras NFC
Como usuario,
quiero que el sistema detecte pulseras NFC automáticamente,
para identificar estudiantes al ingresar.

**Criterios de Aceptación**
- El sistema detecta pulseras en rango y muestra la información.
- Se registra la detección en la BD.

#### Historia de Usuario: Leer ID único pulsera
Como usuario,
quiero que el sistema lea el ID único de la pulsera NFC,
para asociar la pulsera al estudiante correcto.

**Criterios de Aceptación**
- El sistema lee y almacena el ID único de cada pulsera.
- Se valida la asociación con el estudiante.

#### Historia de Usuario: Asociar ID con estudiante
Como usuario,
quiero asociar el ID de la pulsera NFC con el estudiante,
para vincular identidad física y digital.

**Criterios de Aceptación**
- El sistema permite asociar pulseras a estudiantes.
- Se valida la asociación antes de registrar asistencia.

#### Historia de Usuario: Mostrar detecciones tiempo real
Como usuario,
quiero ver las detecciones de pulseras en tiempo real,
para monitorear la actividad en los puntos de control.

**Criterios de Aceptación**
- El sistema muestra las detecciones en la interfaz.
- Se actualiza la información en tiempo real.

#### Historia de Usuario: Múltiples detecciones
Como usuario,
quiero que el sistema procese múltiples detecciones simultáneas,
para agilizar el registro de asistencias.

**Criterios de Aceptación**
- El sistema puede procesar varias pulseras al mismo tiempo.
- Se registran todas las asistencias correctamente.

#### Historia de Usuario: Validar ID pulsera
Como usuario,
quiero validar la autenticidad del ID de la pulsera,
para evitar fraudes y errores.

**Criterios de Aceptación**
- El sistema verifica el ID contra la BD.
- Solo pulseras válidas pueden registrar asistencia.

#### Historia de Usuario: Verificar estado activo
Como usuario,
quiero verificar que el estudiante esté activo,
para autorizar el registro de asistencia.

**Criterios de Aceptación**
- El sistema consulta el estado en la BD.
- Solo estudiantes activos pueden registrar asistencia.

#### Historia de Usuario: Mostrar datos estudiante
Como usuario,
quiero ver los datos del estudiante al registrar asistencia,
para confirmar identidad y evitar errores.

**Criterios de Aceptación**
- El sistema muestra los datos completos en la interfaz.
- Se valida la información antes de registrar asistencia.

#### Historia de Usuario: Autorización manual
Como guardia,
quiero autorizar manualmente el acceso de estudiantes,
para tener control final sobre el ingreso.

**Criterios de Aceptación**
- El guardia puede autorizar o denegar el acceso desde la app.
- Se registra la decisión con timestamp.

#### Historia de Usuario: Registrar decisión timestamp
Como guardia,
quiero registrar la decisión de acceso con fecha y hora,
para mantener trazabilidad y auditoría.

**Criterios de Aceptación**
- El sistema almacena la decisión con usuario, fecha y hora.
- Se puede consultar el historial de decisiones.

#### Historia de Usuario: Registrar accesos
Como usuario,
quiero registrar todos los accesos de entrada y salida,
para controlar los movimientos en el campus.

**Criterios de Aceptación**
- El sistema registra cada acceso con fecha, hora y usuario.
- Se puede consultar el historial completo.

#### Historia de Usuario: Guardar fecha, hora, datos
Como usuario,
quiero que el sistema guarde la fecha, hora y datos relevantes de cada evento,
para mantener un registro completo y seguro.

**Criterios de Aceptación**
- El sistema almacena todos los datos en la BD.
- Se puede consultar y exportar el historial.

#### Historia de Usuario: Distinguir entrada/salida
Como usuario,
quiero que el sistema distinga entre entradas y salidas,
para saber quién está dentro del campus.

**Criterios de Aceptación**
- El sistema registra si el acceso es de entrada o salida.
- Se puede consultar el estado actual de cada usuario.

#### Historia de Usuario: Registrar ubicación
Como usuario,
quiero que el sistema registre la ubicación de cada acceso,
para saber por dónde ingresó cada usuario.

**Criterios de Aceptación**
- El sistema almacena la ubicación en cada registro de acceso.
- Se puede consultar y filtrar por ubicación.

#### Historia de Usuario: Historial completo
Como administrador,
quiero consultar el historial completo de accesos,
para auditorías y análisis de seguridad.

**Criterios de Aceptación**
- El sistema muestra el historial ordenado por fecha y usuario.
- Se pueden exportar los datos para análisis externo.

---

### Sprint 4

#### Historia de Usuario: Recopilar datos ML
Como administrador,
quiero recopilar datos para Machine Learning,
para futuros análisis y predicciones.

**Criterios de Aceptación**
- El sistema almacena los datos relevantes en la BD.
- Se pueden exportar para entrenamiento externo.

#### Historia de Usuario: Analizar patrones flujo
Como administrador,
quiero analizar los patrones de flujo de estudiantes,
para optimizar la gestión de accesos y recursos.

**Criterios de Aceptación**
- El sistema genera reportes básicos de flujo.
- Se pueden visualizar tendencias en la interfaz.

#### Historia de Usuario: Predecir horarios pico
Como administrador,
quiero predecir los horarios pico de acceso,
para mejorar la planificación de recursos.

**Criterios de Aceptación**
- El sistema utiliza los datos históricos para estimar horarios pico.
- Se muestran alertas en la interfaz.

#### Historia de Usuario: Sugerir horarios buses
Como administrador,
quiero sugerir horarios de buses según el flujo de estudiantes,
para optimizar el transporte universitario.

**Criterios de Aceptación**
- El sistema recomienda horarios basados en el análisis de datos.
- Se pueden ajustar manualmente las sugerencias.

#### Historia de Usuario: Alertas congestión
Como administrador,
quiero recibir alertas de congestión en puntos de control,
para tomar decisiones rápidas y evitar aglomeraciones.

**Criterios de Aceptación**
- El sistema detecta y notifica congestión en tiempo real.
- Se pueden configurar umbrales de alerta.

#### Historia de Usuario: Regresión lineal
Como administrador,
quiero aplicar regresión lineal a los datos de acceso,
para identificar tendencias y patrones.

**Criterios de Aceptación**
- El sistema realiza análisis estadístico básico.
- Se muestran resultados en reportes.

#### Historia de Usuario: Clustering
Como administrador,
quiero agrupar los datos de acceso por características,
para segmentar usuarios y optimizar recursos.

**Criterios de Aceptación**
- El sistema realiza clustering básico sobre los datos.
- Se pueden visualizar los grupos en la interfaz.

#### Historia de Usuario: Series temporales
Como administrador,
quiero analizar series temporales de accesos,
para prever tendencias y planificar recursos.

**Criterios de Aceptación**
- El sistema almacena y analiza datos temporales.
- Se muestran gráficos de evolución en el tiempo.

#### Historia de Usuario: Entrenar con históricos
Como administrador,
quiero entrenar modelos ML con datos históricos,
para mejorar la precisión de las predicciones.

**Criterios de Aceptación**
- El sistema permite exportar datos históricos para entrenamiento.
- Se pueden comparar resultados antes y después del entrenamiento.

#### Historia de Usuario: Actualización semanal modelo
Como administrador,
quiero que el modelo ML se actualice semanalmente,
para mantener la precisión y adaptarse a cambios.

**Criterios de Aceptación**
- El sistema programa actualizaciones automáticas del modelo.
- Se notifica al administrador tras cada actualización.

---

### Sprint 5

#### Historia de Usuario: Dashboard general accesos
Como administrador,
quiero ver un dashboard general de accesos,
para monitorear la actividad y tomar decisiones informadas.

**Criterios de Aceptación**
- El sistema muestra métricas clave en tiempo real.
- Se pueden filtrar y exportar los datos.

#### Historia de Usuario: Gráficos flujo horarios
Como administrador,
quiero ver gráficos de flujo de accesos por horarios,
para identificar patrones y optimizar recursos.

**Criterios de Aceptación**
- El sistema genera gráficos automáticos con los datos de acceso.
- Se pueden ajustar los rangos de tiempo y filtros.

#### Historia de Usuario: Predicciones modelo ML
Como administrador,
quiero obtener predicciones del modelo ML,
para anticipar necesidades y mejorar la gestión.

**Criterios de Aceptación**
- El sistema muestra predicciones basadas en los datos actuales.
- Se pueden comparar con los resultados reales.

#### Historia de Usuario: Reportes eficiencia buses
Como administrador,
quiero ver reportes de eficiencia de los buses universitarios,
para optimizar el transporte y reducir tiempos de espera.

**Criterios de Aceptación**
- El sistema calcula y muestra la eficiencia de los buses.
- Se pueden exportar los reportes para análisis externo.

#### Historia de Usuario: Exportar reportes PDF/Excel
Como administrador,
quiero exportar reportes en PDF o Excel,
para compartir información y realizar análisis avanzado.

**Criterios de Aceptación**
- El sistema permite exportar los reportes generados.
- Se mantiene el formato y la integridad de los datos.

#### Historia de Usuario: Estudiantes más activos
Como administrador,
quiero ver un ranking de los estudiantes más activos,
para reconocer participación y detectar patrones.

**Criterios de Aceptación**
- El sistema calcula y muestra el ranking actualizado.
- Se pueden filtrar por periodo y carrera.

#### Historia de Usuario: Horarios pico ML
Como administrador,
quiero identificar los horarios pico mediante ML,
para mejorar la planificación y evitar congestiones.

**Criterios de Aceptación**
- El sistema utiliza ML para detectar horarios pico.
- Se muestran alertas y recomendaciones.

#### Historia de Usuario: Precisión modelo ML
Como administrador,
quiero medir la precisión del modelo ML,
para evaluar su desempeño y realizar mejoras.

**Criterios de Aceptación**
- El sistema calcula métricas de precisión automáticamente.
- Se muestran resultados en reportes y gráficos.

#### Historia de Usuario: Uso buses sugerido vs real
Como administrador,
quiero comparar el uso sugerido de buses con el uso real,
para ajustar la planificación y mejorar la eficiencia.

**Criterios de Aceptación**
- El sistema compara datos sugeridos y reales.
- Se muestran diferencias y recomendaciones.

#### Historia de Usuario: Comparativo antes/después
Como administrador,
quiero comparar métricas antes y después de implementar mejoras,
para evaluar el impacto de los cambios.

**Criterios de Aceptación**
- El sistema muestra comparativos claros y detallados.
- Se pueden exportar los resultados para análisis externo.

#### Historia de Usuario: Sincronización app-servidor
Como usuario,
quiero que la app y el servidor estén sincronizados,
para garantizar la consistencia de los datos.

**Criterios de Aceptación**
- El sistema sincroniza datos automáticamente.
- Se notifica al usuario en caso de errores o conflictos.

#### Historia de Usuario: Funcionalidad offline
Como usuario,
quiero que la app funcione sin conexión a internet,
para registrar asistencias y consultar datos en cualquier momento.

**Criterios de Aceptación**
- El sistema almacena datos localmente y los sincroniza al reconectar.
- Se notifica al usuario sobre el estado de la conexión.

#### Historia de Usuario: Web y app mismo servidor
Como usuario,
quiero que la web y la app compartan el mismo servidor,
para facilitar la gestión y el mantenimiento.

**Criterios de Aceptación**
- El sistema permite acceder a la web y la app desde la misma URL.
- Se mantiene la seguridad y el rendimiento.

#### Historia de Usuario: Múltiples guardias simultáneos
Como administrador,
quiero que varios guardias puedan operar simultáneamente,
para mejorar la cobertura y eficiencia del sistema.

**Criterios de Aceptación**
- El sistema permite la concurrencia de guardias.
- Se gestionan correctamente los accesos y registros.

#### Historia de Usuario: Actualizaciones tiempo real
Como usuario,
quiero recibir actualizaciones en tiempo real,
para estar informado de los cambios y eventos importantes.

**Criterios de Aceptación**
- El sistema utiliza WebSocket o similar para notificaciones.
- Se muestra la información actualizada en la interfaz.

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
