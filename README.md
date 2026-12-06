# Proyecto Final DevOps – Sistema de Gestión de Tareas

**Electiva 1 – DevOps | ITLA 2026**

---

## 1. Descripción del proyecto

Este proyecto consiste en una aplicación web para la gestión de tareas, desarrollada con **Node.js**, **Express** y **SQLite**. 

Su objetivo es aplicar conceptos y herramientas DevOps mediante la automatización de pruebas, análisis estático, construcción de imágenes Docker, integración continua y despliegue continuo (CI/CD). La aplicación permite crear, consultar, completar y eliminar tareas, incorporando además persistencia de datos, métricas, registros de actividad y alertas básicas.

---

## 2. Tecnologías utilizadas

* **Entorno y Backend:** Node.js 22, Express
* **Base de datos:** SQLite (`better-sqlite3`)
* **Calidad y Pruebas:** Jest, Supertest, ESLint
* **Contenedorización:** Docker
* **Control de versiones y CI/CD:** Git, GitHub, GitHub Actions
* **Registro y Despliegue:** GitHub Container Registry (GHCR), GitHub Pages

---

## 3. Funcionalidades

* Crear tareas.
* Consultar todas las tareas.
* Marcar tareas como completadas o pendientes.
* Eliminar tareas.
* Guardar información de forma persistente en una base de datos SQLite.
* Consultar el estado de salud de la aplicación.
* Consultar métricas de rendimiento y alertas.
* Registrar eventos del sistema mediante logs en formato JSON.

---

## 4. Estructura del proyecto

```text
plantilla-devops-itla/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── src/
│   ├── app.js
│   ├── server.js
│   └── database.js
├── tests/
│   └── app.test.js
├── .gitignore
├── Dockerfile
├── eslint.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 5. Requisitos previos

Para ejecutar el proyecto localmente se necesita:
* **Node.js** 22 o superior.
* **npm** (gestor de paquetes).
* **Git**.

Para ejecutar la aplicación mediante contenedores se necesita:
* **Docker Desktop** o **Docker Engine**.

---

## 6. Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Jason-0525/practica-3-devops-itla.git
   ```

2. **Entrar en la carpeta del proyecto:**
   ```bash
   cd practica-3-devops-itla
   ```

3. **Instalar las dependencias:**
   ```bash
   npm ci
   ```

4. **Ejecutar el análisis estático:**
   ```bash
   npm run lint
   ```

5. **Ejecutar las pruebas:**
   ```bash
   npm test
   ```

6. **Iniciar la aplicación:**
   ```bash
   npm start
   ```

La aplicación estará disponible en: `http://localhost:3000`  
La base de datos SQLite se guarda en `data/tareas.db` por defecto.

---

## 7. Endpoints de la API REST

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Comprueba el estado de la aplicación. |
| `GET` | `/metrics` | Consulta métricas y alertas. |
| `GET` | `/api/tareas` | Obtiene todas las tareas. |
| `POST` | `/api/tareas` | Crea una nueva tarea. |
| `PATCH` | `/api/tareas/:id` | Cambia el estado de una tarea. |
| `DELETE` | `/api/tareas/:id` | Elimina una tarea. |

### Ejemplo de creación de una tarea
* **Endpoint:** `POST /api/tareas`
* **Solicitud (Body JSON):**
  ```json
  {
    "titulo": "Completar proyecto DevOps"
  }
  ```

---

## 8. Pruebas automatizadas y cobertura

El proyecto utiliza **Jest** y **Supertest** para comprobar el funcionamiento de la API. Se implementaron **10 pruebas automatizadas** que verifican:
* Estado de la aplicación.
* Creación de tareas y validación de campos obligatorios.
* Cambio del estado de las tareas.
* Manejo de errores ante tareas inexistentes.
* Eliminación de tareas.
* Consulta de métricas.
* Persistencia de datos en SQLite.

Para ejecutar las pruebas:
```bash
npm test
```

La configuración establece una cobertura mínima global del **80 %** para instrucciones, ramas, funciones y líneas.

### Últimos resultados locales registrados

| Indicador | Resultado |
| :--- | :--- |
| **Pruebas aprobadas** | 10 |
| **Pruebas fallidas** | 0 |
| **Cobertura de instrucciones** | 93.54 % |
| **Cobertura de ramas** | 84.61 % |
| **Cobertura de funciones** | 90.90 % |
| **Cobertura de líneas** | 95.08 % |

---

## 9. Análisis estático con ESLint

Se utiliza **ESLint** para mantener la calidad y detectar problemas en el código fuente.

```bash
npm run lint
```
*Nota: Este análisis se ejecuta automáticamente durante el pipeline de GitHub Actions.*

---

## 10. Contenedorización con Docker

El proyecto incluye un `Dockerfile` basado en **Node.js 22**.

* **Construir la imagen:**
  ```bash
  docker build -t plantilla-devops-itla:local .
  ```
* **Ejecutar el contenedor:**
  ```bash
  docker run -d --name tareas-app -p 3000:3000 -v tareas-data:/app/data plantilla-devops-itla:local
  ```
* **Consultar el estado:**
  ```bash
  docker ps
  ```
* **Consultar los logs:**
  ```bash
  docker logs tareas-app
  ```
* **Detener el contenedor:**
  ```bash
  docker stop tareas-app
  ```
* **Eliminar el contenedor:**
  ```bash
  docker rm tareas-app
  ```

> **Nota sobre persistencia:** El volumen `tareas-data` permite conservar la base de datos SQLite aunque el contenedor sea eliminado y creado nuevamente.

---

## 11. Integración y entrega continua (CI/CD)

El pipeline está definido en `.github/workflows/ci.yml` utilizando **GitHub Actions** para automatizar los siguientes pasos:

1. **Checkout:** Descarga el código del repositorio.
2. **Setup Node.js:** Configura el entorno con Node.js 22.
3. **Instalación:** Instala dependencias limpias mediante `npm ci`.
4. **ESLint:** Realiza el análisis estático del código.
5. **Jest:** Ejecuta las pruebas automatizadas y verifica los umbrales de cobertura.
6. **Docker Build:** Construye la imagen de la aplicación.
7. **GHCR:** Publica la imagen en GitHub Container Registry.
8. **GitHub Pages:** Despliega el frontend estático.

*El trabajo de publicación en GHCR se dispara automáticamente al realizar un `push` a la rama `main`, siempre que se superen todas las validaciones previas.*

---

## 12. Publicación de la imagen en GHCR

* **Repositorio de contenedores:** [Package en GitHub](https://github.com/users/Jason-0525/packages/container/package/practica-3-devops-itla)
* **Imagen (última versión):** `ghcr.io/jason-0525/practica-3-devops-itla:latest`
* **Imagen (etiquetada por commit):** Ej. `ghcr.io/jason-0525/practica-3-devops-itla:sha-af0b2ae`

### Comandos de uso desde GHCR
* **Descargar la imagen:**
  ```bash
  docker pull ghcr.io/jason-0525/practica-3-devops-itla:latest
  ```
* **Ejecutar el contenedor:**
  ```bash
  docker run -d --name tareas-app -p 3000:3000 -v tareas-data:/app/data ghcr.io/jason-0525/practica-3-devops-itla:latest
  ```

---

## 13. Monitoreo, métricas y alertas

* **Endpoint de métricas (`GET /metrics`):** Proporciona información en tiempo real sobre:
  * Cantidad total de solicitudes recibidas.
  * Cantidad de errores HTTP 500 o superiores registrados.
  * Total de tareas almacenadas en base de datos.
  * Tiempo de actividad (*uptime*) de la aplicación.
  * Alertas activas detectadas.
* **Sistema de alertas:** Cuando el contador de errores HTTP 500+ es mayor que cero, se genera automáticamente una alerta de nivel **crítico**.
* **Logs estructurados:** Los eventos de la aplicación se registran en formato **JSON**, facilitando su lectura, consulta y análisis posterior.
* **Endpoint de salud (`GET /health`):** Permite verificar rápidamente que el servicio está operativo.

---

## 14. Despliegue en GitHub Pages

La interfaz web estática se encuentra publicada mediante GitHub Pages:
* **Repositorio:** [https://github.com/Jason-0525/practica-3-devops-itla](https://github.com/Jason-0525/practica-3-devops-itla)
* **Aplicación en vivo:** [https://jason-0525.github.io/practica-3-devops-itla/](https://jason-0525.github.io/practica-3-devops-itla/)

> **Importante:** GitHub Pages aloja únicamente el frontend estático. Para utilizar las funcionalidades completas de la API REST y la persistencia en SQLite, se debe ejecutar el servidor Node.js localmente o mediante su contenedor Docker.

---

## 15. Comprobación del pipeline

Se verificó el correcto funcionamiento del flujo CI/CD en GitHub Actions. La ejecución correspondiente al commit `af0b2ae` finalizó satisfactoriamente con los siguientes resultados:
* ✅ **Validación de la aplicación (Lint + Tests):** Exitosa.
* ✅ **Publicación de la imagen en GHCR:** Exitosa (etiquetas `latest` y `sha-af0b2ae` verificadas).
* ✅ **Despliegue en GitHub Pages:** Exitoso.

---

## 16. Manual básico de operaciones

| Operación | Comando o recurso |
| :--- | :--- |
| **Iniciar aplicación** | `npm start` |
| **Ejecutar pruebas** | `npm test` |
| **Ejecutar ESLint** | `npm run lint` |
| **Construir imagen Docker** | `docker build -t plantilla-devops-itla:local .` |
| **Consultar contenedor** | `docker ps` |
| **Consultar logs** | `docker logs tareas-app` |
| **Comprobar salud** | `http://localhost:3000/health` |
| **Consultar métricas** | `http://localhost:3000/metrics` |

### Persistencia y mantenimiento
* La base de datos local se almacena en `data/tareas.db`.
* En entornos Docker se utiliza el volumen nombrado `tareas-data`. **No elimine este volumen** si desea conservar los datos entre actualizaciones del contenedor.
* Ante cualquier comportamiento inesperado, revise primero los registros del contenedor con `docker logs tareas-app`.

---

## 17. Repositorio

* **Código fuente:** [https://github.com/Jason-0525/practica-3-devops-itla](https://github.com/Jason-0525/practica-3-devops-itla)
* **Rama principal:** `main`

---

## 18. Conclusión

El desarrollo de este proyecto permitió implementar una aplicación web funcional con persistencia de datos aplicando prácticas y herramientas fundamentales de la cultura DevOps. 

Se logró configurar un pipeline automatizado con **GitHub Actions** capaz de ejecutar análisis estático, pruebas unitarias y de integración, construcción de imágenes **Docker**, publicación en **GHCR** y despliegue continuo en **GitHub Pages**. Asimismo, la incorporación de endpoints de salud, métricas, logs en JSON y alertas básicas sienta las bases para la observabilidad y el monitoreo continuo del sistema.