# Mesta Green Leafs Spain - Proyecto Web

## 🚀 Cómo ejecutar el proyecto

### Instalación de dependencias
```bash
npm install
```

### Desarrollo (desarrollo local)
```bash
npm run dev
```
El proyecto estará disponible en `http://localhost:5173`

### Build para producción
```bash
npm run build
```
Los archivos compilados estarán en la carpeta `dist/`

### Preview de la build
```bash
npm run preview
```

### Verificar código (linting)
```bash
npm run lint
```

## 📋 Stack tecnológico

- **React 18.3** - Framework de UI
- **Vite 5** - Bundler y herramienta de desarrollo
- **Tailwind CSS 3.4** - Framework de CSS
- **React Hook Form 7.5** - Gestión de formularios
- **EmailJS** - Envío de emails (configurar en Contact.jsx)

## 📁 Estructura del proyecto

```
src/
├── components/        # Componentes React
│   ├── Header.jsx     # Navegación superior
│   ├── Hero.jsx       # Sección de bienvenida
│   ├── About.jsx      # Sección sobre nosotros
│   ├── Production.jsx # Capacidad productiva
│   ├── Products.jsx   # Nuestros productos
│   ├── Quality.jsx    # Control de calidad
│   ├── Values.jsx     # Nuestros valores
│   ├── Contact.jsx    # Formulario de contacto
│   └── Footer.jsx     # Pie de página
├── App.jsx            # Componente principal
├── main.jsx           # Punto de entrada
└── index.css          # Estilos globales

public/               # Archivos estáticos

dist/                 # Build final (generado)
```

## 🎨 Personalización

### Colores
Los colores primarios están definidos en `tailwind.config.js`:
- **Color primario**: `#0f7938` (verde Mesta)
- **Color primario claro**: `#1a9d53`

### Configurar envío de emails
Para habilitar el envío de emails, necesitas configurar Formspree o EmailJS:

1. Ve a `src/components/Contact.jsx`
2. Reemplaza `YOUR_FORM_ID` con tu ID de Formspree o configura EmailJS

## 📝 Notas

- La página está totalmente **responsiva** (mobile, tablet, desktop)
- Diseño moderno con **bento grids** en tema oscuro
- **Smooth scrolling** entre secciones
- Formulario de contacto con **validación** integrada
- Todos los estilos usan **Tailwind CSS**

## 🔧 Comandos útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Ver preview de la build
npm run preview

# Verificar código
npm run lint
```

## 📞 Información de contacto

**Mesta Green Leafs Spain S.L.**
Becerril de Campos, Palencia, España
Desde 2018
