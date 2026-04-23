# PantryScope

Aplicación web para explorar recetas colombianas. Requiere autenticarse con usuario y contraseña para acceder al catálogo.

---

## Requisitos

- Node.js 18 o superior
- El backend corriendo en `http://localhost:8081`

---

## Instalación

```bash
npm install
```

## Correr el proyecto

```bash
npm run dev
```

Abre el navegador en `http://localhost:5173`

---

## Credenciales

| Usuario | Contraseña |
|---|---|
| admin | admin123 |
| nicolas | recetas2026 |

---

## Funcionalidades

- Login con token JWT
- Catálogo de recetas protegido
- Filtro por categoría (Plato Fuerte, Sopa, Desayuno, Postre, Bebida)
- Modal con el detalle de cada receta

---

## Estructura del proyecto

```
src/
├── components/
│   ├── LoginForm.tsx       # Formulario de login
│   ├── RecipeCardNcd.tsx   # Tarjeta de cada receta
│   ├── TagFilter.tsx       # Botones de filtro por categoría
│   └── RecipeDetail.tsx    # Modal de detalle
├── hooks/
│   ├── use-auth.ts         # Manejo de sesión y token
│   └── use-recipes.ts      # Carga de recetas desde el backend
├── types/
│   ├── auth.ts             # Tipo LoginCredentials
│   └── recipe.ts           # Tipo Receta
├── student.ts              # Datos del estudiante
└── App.tsx                 # Componente principal
```

---

## Estudiante

- **Nombre:** Nicolas Castaño Diosa
- **Documento:** 1046982226
- **Examen:** PantryScope (Parte I)
```