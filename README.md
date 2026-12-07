# Morgan Strauss · Tienda de indumentaria

Tienda online de remeras con diseños únicos, hecha con **React + Vite + JavaScript** y **Firebase** (Firestore y Authentication). Proyecto final del curso de React JS.

## Funcionalidades

- **Inicio:** muestra los productos en oferta (`oferta: true`) leídos desde Firestore.
- **Productos:** muestra todos los productos del catálogo. Cada producto se puede abrir para ver su detalle y agregar al carrito.
- **Nosotros:** muestra el equipo, leído desde Firestore.
- **Carrito (Context API):** elegir el talle (S, M, L, XL, XXL o XXXL) y agregar desde la card del producto (sin superar el stock), eliminar un producto y vaciar el carrito. El mismo producto en distintos talles aparece como líneas separadas.
- **Login y registro (Firebase Authentication)** con `AuthContext`.
- **Rutas protegidas:**
  - `/perfil`: solo usuarios con sesión iniciada.
  - `/admin`: solo el usuario administrador.
- **Panel de gestión (administrador):**
  - CRUD de productos: crear, editar, eliminar y listar, con validaciones.
  - Cupones: crear y eliminar.
  - Carga de datos de ejemplo (productos y equipo) en Firestore.
- **Estados de carga y errores:** spinner mientras se obtienen los datos y mensajes claros si falla la comunicación con Firebase.
- **Diseño responsivo** con `display: flex` y `flex-wrap: wrap`.

## Tecnologías

React 18 · Vite 5 · React Router 6 · Firebase (Firestore + Authentication) · CSS

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior (recomendado 20 o superior) y npm.
- Una cuenta de Google para usar [Firebase](https://console.firebase.google.com/) (el plan gratuito alcanza).

## Instalación y ejecución en local

1. Clonar el repositorio e ingresar a la carpeta:

   ```bash
   git clone https://github.com/TU_USUARIO/tienda-indumentaria.git
   cd tienda-indumentaria
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear el archivo `.env` en la raíz del proyecto (al lado de `package.json`). Se puede copiar de `.env.example`:

   ```bash
   cp .env.example .env
   ```

   Después completar los valores (ver la sección siguiente para saber de dónde sacarlos).

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir la dirección que aparece en la terminal (por defecto `http://localhost:5173`).

> Si cambiás el archivo `.env`, hay que frenar el servidor (`Ctrl + C`) y volver a correr `npm run dev`.

## Configurar Firebase

### 1. Crear el proyecto

1. Entrar a la [consola de Firebase](https://console.firebase.google.com/) y crear un proyecto nuevo.
2. En **Compilación → Firestore Database**, crear la base de datos (ubicación a elección).
3. En **Compilación → Authentication → Método de acceso**, habilitar **Correo electrónico/contraseña**.

### 2. Obtener las claves

1. En **Configuración del proyecto (ícono de engranaje) → Tus apps**, registrar una app web (`</>`).
2. Copiar los valores de `firebaseConfig` al archivo `.env`:

   | Variable del `.env`                 | Valor de `firebaseConfig` |
   | ----------------------------------- | ------------------------- |
   | `VITE_FIREBASE_API_KEY`             | `apiKey`                  |
   | `VITE_FIREBASE_AUTH_DOMAIN`         | `authDomain`              |
   | `VITE_FIREBASE_PROJECT_ID`          | `projectId`               |
   | `VITE_FIREBASE_STORAGE_BUCKET`      | `storageBucket`           |
   | `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId`       |
   | `VITE_FIREBASE_APP_ID`              | `appId`                   |
   | `VITE_ADMIN_EMAIL`                  | el email del administrador (lo elegís vos) |

### 3. Crear el usuario administrador

1. Elegir un email para el administrador y ponerlo en `VITE_ADMIN_EMAIL`.
2. Abrir la app, ir a **Ingresar → Registrate** y crear la cuenta con ese mismo email y una contraseña.
3. Al iniciar sesión con ese email aparece la opción **Gestión** en el menú. Cualquier otro usuario registrado es un cliente y no puede entrar al panel.

### 4. Cargar los datos de ejemplo

Con la sesión del administrador iniciada, entrar a **Gestión** y, al final de la página, tocar **Cargar datos de ejemplo**. Se crean 4 productos (2 de ellos en oferta) y el equipo que se muestra en **Nosotros**.

Para cambiar los nombres, roles y fotos del equipo, editar `src/data/datosEjemplo.js` y volver a cargar los datos de ejemplo, o editar los documentos de la colección `equipo` desde la consola de Firebase.

### 5. Reglas de seguridad de Firestore

En **Firestore Database → Reglas**, pegar lo siguiente (reemplazando el email por el del administrador) y publicar:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function esAdmin() {
      return request.auth != null
        && request.auth.token.email == 'admin@tuemail.com';
    }

    match /productos/{id} {
      allow read: if true;
      allow write: if esAdmin();
    }

    match /equipo/{id} {
      allow read: if true;
      allow write: if esAdmin();
    }

    match /cupones/{id} {
      allow read, write: if esAdmin();
    }
  }
}
```

Así cualquiera puede ver los productos y el equipo, pero solo el administrador puede crear, editar o eliminar productos y cupones.

## Colecciones de Firestore

| Colección   | Campos                                                                 |
| ----------- | ---------------------------------------------------------------------- |
| `productos` | `nombre`, `descripcion`, `precio` (número), `stock` (número), `urlImagen`, `oferta` (booleano) |
| `cupones`   | `codigo`, `descuento` (porcentaje entero de 1 a 100)                   |
| `equipo`    | `nombre`, `rol`, `foto`, `orden` (número)                              |

La imagen de un producto puede ser una URL de la web (`https://.../imagen.webp`) o una imagen local guardada en `public/img/` (se escribe como `/img/imagen.jpg`).

## Validaciones

- **Producto:** nombre obligatorio (mínimo 3 caracteres), precio mayor a 0, stock entero mayor o igual a 0, imagen obligatoria (URL o ruta que empiece con `/`).
- **Carrito:** hay que elegir un talle para agregar, y no se puede agregar más cantidad que el stock disponible (el stock es por producto y se comparte entre todos los talles).
- **Cupón:** código de 3 a 15 letras o números, sin repetir; descuento entero entre 1 y 100.
- **Login y registro:** nombre, email y contraseña de al menos 6 caracteres. Los errores de Firebase se muestran traducidos.

## Rutas

| Ruta         | Descripción                            | Acceso                |
| ------------ | -------------------------------------- | --------------------- |
| `/`          | Inicio: productos en oferta            | Público               |
| `/productos` | Todos los productos                    | Público               |
| `/nosotros`  | Equipo                                 | Público               |
| `/carrito`   | Carrito de compras                     | Público               |
| `/login`     | Iniciar sesión / crear cuenta          | Público               |
| `/perfil`    | Datos del usuario                      | Usuario con sesión    |
| `/admin`     | Gestión de productos y cupones         | Solo administrador    |

## Scripts

| Comando           | Descripción                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                             |
| `npm run build`   | Genera la versión de producción en la carpeta `dist` |
| `npm run preview` | Sirve localmente la carpeta `dist`                 |

## Estructura del proyecto

```
├── public/
│   ├── _redirects            # Reescritura para que las rutas funcionen en Netlify
│   └── img/                  # Imágenes locales (productos, equipo)
├── src/
│   ├── components/           # Layout, Header, Nav, Footer, Item, ItemListContainer, Modal...
│   │   └── admin/            # Productos, formulario de producto, cupones, datos de ejemplo
│   ├── context/              # AuthContext y CarritoContext
│   ├── data/                 # Datos de ejemplo
│   ├── firebase/             # Configuración de Firebase
│   ├── hooks/                # useDatos (carga, error y reintento)
│   ├── pages/                # Inicio, Productos, Nosotros, Carrito, Login, Perfil, Admin
│   ├── services/             # Acceso a Firestore (productos, cupones, equipo)
│   ├── utils/                # Formato de precios, errores e imágenes
│   ├── App.jsx               # Rutas
│   ├── index.css             # Estilos
│   └── main.jsx
├── .env.example              # Plantilla de variables de entorno
└── package.json
```

## Despliegue en Netlify

Las variables del `.env` **no se suben a GitHub**, así que hay que cargarlas también en Netlify.

### Opción A: desde GitHub (recomendada)

1. Subir el proyecto a un repositorio de GitHub.
2. En [Netlify](https://app.netlify.com/): **Add new site → Import an existing project → GitHub** y elegir el repositorio.
3. Configuración de compilación:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. En **Site configuration → Environment variables**, agregar las 7 variables del `.env` (las 6 de Firebase y `VITE_ADMIN_EMAIL`).
5. Desplegar. Si se agregan las variables después del primer deploy, hacer **Deploys → Trigger deploy → Clear cache and deploy site**.

### Opción B: arrastrando la carpeta `dist`

1. Tener el archivo `.env` completo y correr `npm run build`.
2. Arrastrar la carpeta `dist` a [app.netlify.com/drop](https://app.netlify.com/drop).

El archivo `public/_redirects` hace que al recargar o abrir directamente rutas como `/productos` o `/admin` no aparezca un error 404.

> Si el login falla en el sitio publicado, revisar en Firebase **Authentication → Configuración → Dominios autorizados** que esté el dominio de Netlify.

## Usuario administrador para la corrección

| Email | Contraseña |
| ----- | ---------- |
| admin@morganstrauss.com| User123 |

## Compatibilidad

La aplicación usa solo HTML, CSS y JavaScript estándar (flexbox, variables CSS), por lo que funciona en las versiones actuales de Chrome, Edge, Firefox y Safari, tanto en computadora como en celular.
