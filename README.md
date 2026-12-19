# FiXi 3D - Frontend (Angular)

<!-- ============================================================
     QUÉ ES ESTO:
     Este es el frontend de FiXi 3D. Es la tienda que ve el
     cliente: catálogo, detalle, carrito, login, panel admin.
     Está hecha en Angular 22 y consume la API del backend.
     ============================================================ -->

## Tecnologías que usamos

<!-- Resumen de las herramientas principales del frontend. -->

- Angular 22 + TypeScript
- HttpClient para consumo de la API REST
- Formularios con validaciones (ngModel)
- CSS con tema oscuro neón y fondo interactivo de partículas (canvas)

## Estructura del proyecto

<!-- Este árbol muestra cómo está organizado src/app/.
     Está pensado para que se entienda la lógica de carpetas. -->
frontend/src/app/
├── componentes/ # encabezado, tarjeta-product
├── paginas/ # inicio, catalogo, detalle-producto, carrito, login, admin, etc.
├── servicios/ # auth, tienda, pedidos, admin
├── guards/ # protección de rutas admin
├── interceptores/ # adjunta el JWT a las peticiones
└── config.ts # URL de la API (APP_URL)

text

## Cómo ejecutar el proyecto en local

<!-- Pasos reales para levantar la tienda en tu máquina. -->

1. Instalar dependencias:
   ```bash
   npm install
Apuntar src/app/config.ts a tu backend local:

typescript
export const APP_URL = 'http://localhost:3000';
Levantar el servidor de desarrollo:

bash
ng serve
Queda en http://localhost:4200.

Compilar y publicar en GitHub Pages
<!-- Estos son los comandos que usamos para subir la tienda a GitHub Pages. Sirven si hay que volver a publicar. -->
bash
ng build --configuration production --base-href "/ecommerce-frontend/"
npx angular-cli-ghpages --dir=dist/tienda-web/browser
Producción
<!-- URL real de la tienda publicada. -->
Tienda publicada en: https://bpaomunez-create.github.io/ecommerce-frontend/