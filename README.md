# Aurelia Dashboard (Chatbot Front)

Front-end básico para implementar y gestionar el proyecto de chatbot Aurelia. Proporciona una interfaz de usuario administrativa para visualizar datos basándose en gráficas interactuando con el backend.

## 🚀 Tecnologías

Este proyecto está construido con un stack moderno y eficiente:

- **[React 19](https://react.dev/)**: Biblioteca principal para construir la interfaz de usuario.
- **[Vite](https://vitejs.dev/)**: Entorno de desarrollo rápido y empaquetador eficiente.
- **[React Router](https://reactrouter.com/)**: Enrutamiento para la navegación entre páginas.
- **[Zustand](https://zustand-demo.pmnd.rs/)**: Manejo de estado global simple y ligero.
- **[Recharts](https://recharts.org/)**: Componentes para visualización de datos y gráficos interactivos.
- **[Axios](https://axios-http.com/)**: Cliente HTTP para las peticiones a la API backend.
- **[Lucide React](https://lucide.dev/)**: Colección de íconos SVG consistentes y hermosos.
- **[React Hot Toast](https://react-hot-toast.com/)**: Notificaciones emergentes (toasts) elegantes y fáciles de usar.

## 📋 Requisitos Previos

Asegúrate de tener instalado tu entorno local:

- [Node.js](https://nodejs.org/es/) (versión 20+ recomendada)
- [pnpm](https://pnpm.io/es/) (El administrador de paquetes configurado en el proyecto)

## 🛠️ Instalación y Entorno Local

Sigue estos pasos para levantar el proyecto localmente:

1. Ubícate en el directorio raíz del proyecto front (donde se encuentra este archivo `README.md`):
   ```bash
   cd chatbot_front
   ```

2. Instala las dependencias del proyecto usando `pnpm`:
   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   pnpm dev
   ```

4. Abre tu navegador y navega a la URL generada por Vite (por defecto, suele ser `http://localhost:5173`).

## 📦 Scripts de NPM / pnpm

En el entorno puedes ejecutar los siguientes scripts definidos en el `package.json`:

- `pnpm dev` (o `npm run dev`): Levanta el servidor local con Hot-Module-Replacement (HMR).
- `pnpm build` (o `npm run build`): Compila la aplicación y la optimiza para su despliegue en producción dentro de la carpeta `/dist`.
- `pnpm preview` (o `npm run preview`): Inicia un servidor web local para visualizar cómo quedó la compilación de producción.

## 📂 Organización del Proyecto

- `src/`: Directorio principal del código fuente (páginas, componentes, hooks, servicios, stores, etc.).
- `public/`: Assets estáticos que no requieren ser procesados como imágenes o iconos base (`vite.svg`, etc).
- `index.html`: Punto de entrada global de la aplicación web.
- `vite.config.js`: Archivo fundamental de configuración para Vite.
- `pnpm-workspace.yaml`: Configuración inicial del Workspace de `pnpm`.
