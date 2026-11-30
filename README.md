# Plataforma Académica - Universidad Tecnológica XYZ

Backend con arquitectura de microservicios (Node.js + Express + MySQL 8.4 en Docker).
Cada microservicio sigue arquitectura por capas: routes -> controller -> service -> repository.

| Componente | Puerto | Base de datos (Docker) |
|---|---|---|
| API Gateway | 3000 | - |
| Microservicio Estudiantes | 3001 | mysql-estudiantes (puerto 3307) |
| Microservicio Cursos | 3002 | mysql-cursos (puerto 3308) |

Ver el paso a paso de ejecución en la respuesta del chat / sección "Ejecución" abajo.

## Ejecución
1. Abrir Docker Desktop y esperar a que diga "Engine running".
2. docker compose up -d
3. npm install en cada carpeta (estudiantes-service, cursos-service, api-gateway)
4. npm start en cada carpeta (3 terminales)
5. Probar en http://localhost:3000/api/estudiantes y http://localhost:3000/api/cursos

## Pruebas
npm test dentro de estudiantes-service y cursos-service (no necesitan base de datos).

## Endpoints
POST/GET/GET:id/PUT:id/DELETE:id en /api/estudiantes y /api/cursos (vía gateway)
o /estudiantes (3001) y /cursos (3002) directamente.
