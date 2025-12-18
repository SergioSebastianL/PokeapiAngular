import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, timeout, throwError, of, tap } from 'rxjs';

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2/pokemon';
  private cache = new Map<string, Pokemon>();
  private pendingRequests = new Map<string, Observable<Pokemon>>();

  constructor(private http: HttpClient) {}

  getPokemon(pokemonName: string): Observable<Pokemon> {
    const normalizedName = pokemonName.toLowerCase();
    
    // 1. Verificar caché primero
    if (this.cache.has(normalizedName)) {
      console.log(`✅ Pokemon ${normalizedName} loaded from cache`);
      return of(this.cache.get(normalizedName)!);
    }
    
    // 2. Verificar si ya hay una petición pendiente
    if (this.pendingRequests.has(normalizedName)) {
      console.log(`⏳ Pokemon ${normalizedName} request already pending`);
      return this.pendingRequests.get(normalizedName)!;
    }

    // 3. Hacer nueva petición HTTP con optimizaciones
    const url = `${this.baseUrl}/${normalizedName}`;
    console.log(`🌐 Fetching Pokemon from: ${url}`);
    
    const headers = new HttpHeaders({
      'Accept': 'application/json',
      'Cache-Control': 'public, max-age=3600' // Cache por 1 hora
    });
    
    const request$ = this.http.get<Pokemon>(url, { headers }).pipe(
      timeout(8000), // Reducido a 8 segundos
      tap(pokemon => {
        // Guardar en caché
        this.cache.set(normalizedName, pokemon);
        console.log(`💾 Pokemon ${normalizedName} cached`);
      }),
      catchError(this.handleError),
      tap(() => {
        // Limpiar petición pendiente al completar
        this.pendingRequests.delete(normalizedName);
      })
    );
    
    // Guardar petición pendiente
    this.pendingRequests.set(normalizedName, request$);
    
    return request$;
  }

  // Método para limpiar caché si es necesario
  clearCache(): void {
    this.cache.clear();
    console.log('🗑️ Pokemon cache cleared');
  }

  // Método para precargar Pokémon populares
  preloadPopularPokemon(): void {
    const popularPokemon = ['charmander', 'bulbasaur', 'squirtle', 'pikachu'];
    
    popularPokemon.forEach(name => {
      if (!this.cache.has(name)) {
        this.getPokemon(name).subscribe({
          next: () => console.log(`🚀 Preloaded ${name}`),
          error: () => console.log(`❌ Failed to preload ${name}`)
        });
      }
    });
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';

    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error de red: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      switch (error.status) {
        case 0:
          errorMessage = '🚫 Sin conexión a internet';
          break;
        case 404:
          errorMessage = '🔍 Pokémon no encontrado';
          break;
        case 429:
          errorMessage = '⏰ Demasiadas peticiones, intenta en un momento';
          break;
        case 500:
          errorMessage = '🛠️ Error del servidor de PokéAPI';
          break;
        case 408:
          errorMessage = '⏳ Tiempo de espera agotado';
          break;
        default:
          errorMessage = `❌ Error ${error.status}: ${error.message}`;
      }
    }

    console.error('Pokemon Service Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }
}
