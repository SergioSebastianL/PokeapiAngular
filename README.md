# ApiDemo - Pokédex API Explorer 🎮

Este proyecto es un explorador interactivo de la API de Pokémon construido con Angular 18. Permite consultar información detallada de diferentes Pokémon y visualizar tanto la interfaz formateada como el JSON crudo de la API.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.3.

## ✨ Características

- 🔍 **Exploración de Pokémon**: Interfaz con botones para 10 Pokémon populares
- 📊 **Información detallada**: Estadísticas, tipos, habilidades, altura, peso e imágenes
- 📋 **Vista JSON**: Visualización del JSON crudo devuelto por la API
- 🎨 **Diseño responsivo**: Optimizado para escritorio y móviles
- 🔄 **Manejo de errores**: Gestión robusta de errores de red y timeouts
- ⚡ **Arquitectura limpia**: Servicios separados y componentes reutilizables

## 🚀 Instalación y configuración

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm (incluido con Node.js)
- Angular CLI (se instalará automáticamente)

### Pasos de instalación

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone <url-del-repositorio>
   cd apiDemo
   
   # O navegar al directorio si ya lo tienes
   cd path/to/apiDemo
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Verificar la instalación**
   ```bash
   ng version
   ```

4. **Ejecutar el proyecto**
   ```bash
   ng serve -o
   ```

El navegador se abrirá automáticamente en `http://localhost:4200/`

## 📁 Estructura del proyecto

```
apiDemo/
├── src/
│   ├── app/
│   │   ├── home/                    # Componente principal del Pokédex
│   │   │   ├── home.ts             # Lógica del componente
│   │   │   ├── home.html           # Template HTML
│   │   │   ├── home.css            # Estilos del componente
│   │   │   └── home.spec.ts        # Tests unitarios
│   │   ├── services/               # Servicios de la aplicación
│   │   │   └── pokemon.service.ts  # Servicio para API de Pokémon
│   │   ├── app.config.ts           # Configuración de la aplicación
│   │   ├── app.routes.ts           # Configuración de rutas
│   │   ├── app.ts                  # Componente raíz
│   │   ├── app.html                # Template del componente raíz
│   │   └── app.css                 # Estilos globales del app
│   ├── index.html                  # Página principal
│   ├── main.ts                     # Punto de entrada de la aplicación
│   └── styles.css                  # Estilos globales
├── public/                         # Archivos públicos estáticos
├── angular.json                    # Configuración de Angular CLI
├── package.json                    # Dependencias y scripts
├── tsconfig.json                   # Configuración de TypeScript
└── README.md                       # Este archivo
```

### Descripción de componentes clave

- **`home.ts`**: Componente principal que maneja la lógica de visualización de Pokémon
- **`pokemon.service.ts`**: Servicio que encapsula las llamadas a la API de PokéAPI
- **`app.routes.ts`**: Define las rutas de la aplicación (actualmente solo home)
- **`app.config.ts`**: Configuración global incluyendo HttpClient

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## 🔧 Cómo añadir más Pokémon

Para agregar más Pokémon a la lista de botones disponibles:

1. **Abrir el componente Home**
   ```typescript
   // src/app/home/home.ts
   ```

2. **Modificar la array `pokemonList`**
   ```typescript
   pokemonList = [
     { name: 'charmander', displayName: 'Charmander' },
     { name: 'bulbasaur', displayName: 'Bulbasaur' },
     // ... otros pokémon existentes
     
     // Agregar nuevos Pokémon aquí
     { name: 'garchomp', displayName: 'Garchomp' },
     { name: 'rayquaza', displayName: 'Rayquaza' },
     { name: 'alakazam', displayName: 'Alakazam' },
   ];
   ```

3. **Guardar y ver los cambios**
   Los nuevos botones aparecerán automáticamente en la interfaz.

### 📝 Notas sobre nombres de Pokémon

- Usar nombres en minúsculas sin espacios ni caracteres especiales
- Los nombres deben coincidir exactamente con los de la PokéAPI
- Consultar [pokeapi.co](https://pokeapi.co/) para verificar nombres válidos

## 🌐 Cómo añadir otra API diferente

Para integrar una API adicional (ej: Rick and Morty API, Star Wars API), sigue estos pasos:

### 1. Crear un nuevo servicio

```bash
ng generate service services/nueva-api
```

### 2. Implementar el servicio

```typescript
// src/app/services/nueva-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NuevoTipo {
  // Definir interface según la API
  id: number;
  name: string;
  // ... otras propiedades
}

@Injectable({
  providedIn: 'root'
})
export class NuevaApiService {
  private baseUrl = 'https://api-url-ejemplo.com';

  constructor(private http: HttpClient) {}

  getData(id: string): Observable<NuevoTipo> {
    return this.http.get<NuevoTipo>(`${this.baseUrl}/endpoint/${id}`);
  }
}
```

### 3. Crear un nuevo componente

```bash
ng generate component nueva-seccion
```

### 4. Configurar nuevas rutas

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { NuevaSeccionComponent } from './nueva-seccion/nueva-seccion';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'nueva-api', component: NuevaSeccionComponent }, // Nueva ruta
  { path: '**', redirectTo: '' }
];
```

### 5. Añadir navegación

```html
<!-- src/app/app.html -->
<nav>
  <a routerLink="/home">Pokédex</a>
  <a routerLink="/nueva-api">Nueva API</a>
</nav>
<router-outlet></router-outlet>
```

### 6. Implementar el componente

```typescript
// src/app/nueva-seccion/nueva-seccion.ts
import { Component } from '@angular/core';
import { NuevaApiService, NuevoTipo } from '../services/nueva-api.service';

@Component({
  selector: 'app-nueva-seccion',
  imports: [CommonModule],
  templateUrl: './nueva-seccion.html',
  styleUrl: './nueva-seccion.css'
})
export class NuevaSeccionComponent {
  data: NuevoTipo | null = null;

  constructor(private nuevaApiService: NuevaApiService) {}

  loadData(id: string) {
    this.nuevaApiService.getData(id).subscribe({
      next: (result) => this.data = result,
      error: (err) => console.error(err)
    });
  }
}
```

### 📋 APIs recomendadas para práctica

- **Rick and Morty API**: `https://rickandmortyapi.com/api`
- **Star Wars API**: `https://swapi.dev/api`
- **JSONPlaceholder**: `https://jsonplaceholder.typicode.com`
- **Cat Facts API**: `https://catfact.ninja`
- **Dog CEO API**: `https://dog.ceo/dog-api`

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## 🚨 Troubleshooting

### Problemas comunes y soluciones

#### 1. Error "Cargando Pokémon..." infinito
```bash
# Verificar conexión a internet
ping google.com

# Revisar consola del navegador (F12)
# Buscar errores CORS o de red
```

#### 2. Error de compilación TypeScript
```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
```

#### 3. Puerto 4200 ocupado
```bash
# Usar puerto diferente
ng serve --port 4201
```

#### 4. Errores de CORS en desarrollo
Los errores de CORS son normales en desarrollo. La API de PokéAPI permite solicitudes desde localhost.

### 🔍 Debugging

1. **Abrir DevTools** (F12)
2. **Ir a la pestaña Console**
3. **Buscar logs** que empiecen con:
   - `"HomeComponent constructor called"`
   - `"Loading Pokemon: ..."`
   - `"Pokemon data received:"`

## 🎯 Próximas mejoras sugeridas

- [ ] Búsqueda por nombre personalizada
- [ ] Favoritos guardados en localStorage
- [ ] Comparación entre Pokémon
- [ ] Evoluciones y cadenas evolutivas
- [ ] Sonidos de Pokémon
- [ ] Modo oscuro/claro
- [ ] PWA (Progressive Web App)
- [ ] Tests unitarios completos

## 📚 Tecnologías utilizadas

- **Angular 18**: Framework principal
- **TypeScript**: Lenguaje de programación
- **RxJS**: Programación reactiva
- **PokéAPI**: API REST de Pokémon
- **CSS Grid/Flexbox**: Layout responsivo
- **Angular HttpClient**: Cliente HTTP
- **Angular Router**: Navegación SPA

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto es de uso educativo y está bajo licencia MIT.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

### Enlaces útiles

- 🎮 **PokéAPI Documentation**: [https://pokeapi.co/docs/v2](https://pokeapi.co/docs/v2)
- 📖 **Angular Documentation**: [https://angular.dev](https://angular.dev)
- 🎨 **Angular Material**: [https://material.angular.io](https://material.angular.io)
- 🔧 **RxJS Guide**: [https://rxjs.dev/guide/overview](https://rxjs.dev/guide/overview)
