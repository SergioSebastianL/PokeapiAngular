import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService, Pokemon } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  pokemon: Pokemon | null = null;
  loading = false;
  error = false;
  errorMessage = '';
  selectedPokemon = 'charmander';
  showJson = false;
  pokemonJson = '';

  // Lista de Pokémon populares
  pokemonList = [
    { name: 'charmander', displayName: 'Charmander' },
    { name: 'bulbasaur', displayName: 'Bulbasaur' },
    { name: 'squirtle', displayName: 'Squirtle' },
    { name: 'pikachu', displayName: 'Pikachu' },
    { name: 'eevee', displayName: 'Eevee' },
    { name: 'snorlax', displayName: 'Snorlax' },
    { name: 'charizard', displayName: 'Charizard' },
    { name: 'mewtwo', displayName: 'Mewtwo' },
    { name: 'mew', displayName: 'Mew' },
    { name: 'lucario', displayName: 'Lucario' }
  ];

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('HomeComponent constructor called');
  }

  ngOnInit() {
    console.log('HomeComponent ngOnInit called');

    // Precargar Pokémon populares en background
    this.pokemonService.preloadPopularPokemon();

    // Cargar Pokémon inicial
    this.loadPokemon(this.selectedPokemon);
  }

  loadPokemon(pokemonName: string) {
    // Evitar cargar el mismo Pokémon si ya está seleccionado
    if (this.selectedPokemon === pokemonName && this.pokemon && !this.error) {
      console.log(`Pokemon ${pokemonName} already loaded`);
      return;
    }

    console.log(`Loading Pokemon: ${pokemonName}`);
    const startTime = performance.now();

    this.loading = true;
    this.error = false;
    this.errorMessage = '';
    this.selectedPokemon = pokemonName;

    this.pokemonService.getPokemon(pokemonName).subscribe({
      next: (data) => {
        const endTime = performance.now();
        console.log(`✅ Pokemon data received in ${Math.round(endTime - startTime)}ms:`, data);

        // Actualizar datos
        this.pokemon = data;
        this.pokemonJson = JSON.stringify(data, null, 2);
        this.error = false;
        this.loading = false;
        
        // Forzar detección de cambios para asegurar renderizado
        this.cdr.detectChanges();
        console.log('🎨 View updated - Pokemon rendered');
      },
      error: (err) => {
        const endTime = performance.now();
        console.error(`❌ Pokemon loading error after ${Math.round(endTime - startTime)}ms:`, err);

        this.error = true;
        this.errorMessage = err.message || 'Error loading Pokémon data';
        this.loading = false;
        this.pokemon = null;
        this.pokemonJson = '';
        
        // Forzar detección de cambios para mostrar error
        this.cdr.detectChanges();
        console.log('🎨 Error view updated');
      }
    });
  }

  toggleJsonView() {
    this.showJson = !this.showJson;
    
    // Forzar renderizado cuando cambia la vista
    setTimeout(() => {
      this.cdr.detectChanges();
      console.log(`🎨 View toggled to: ${this.showJson ? 'JSON' : 'Interface'}`);
    }, 0);
  }

  reloadPokemon() {
    console.log('Reloading Pokemon...');
    this.loadPokemon(this.selectedPokemon);
  }

  clearCache() {
    this.pokemonService.clearCache();
    console.log('Cache cleared by user');

    // Mostrar notificación temporal
    const originalMessage = this.errorMessage;
    this.errorMessage = '🗑️ Caché limpiado - Las próximas cargas serán desde la API';
    
    // Forzar renderizado de la notificación
    this.cdr.detectChanges();

    setTimeout(() => {
      if (this.errorMessage.includes('Caché limpiado')) {
        this.errorMessage = originalMessage;
        this.cdr.detectChanges();
      }
    }, 3000);
  }

  // Funciones trackBy para optimizar renderizado de listas
  trackByPokemonName(index: number, item: any): string {
    return item.name;
  }

  trackByTypeName(index: number, item: any): string {
    return item.type.name;
  }

  trackByAbilityName(index: number, item: any): string {
    return item.ability.name;
  }

  trackByStatName(index: number, item: any): string {
    return item.stat.name;
  }

  // Método para debug del estado de renderizado
  debugRender(): void {
    console.log('🔍 Current component state:', {
      pokemon: !!this.pokemon,
      loading: this.loading,
      error: this.error,
      showJson: this.showJson,
      selectedPokemon: this.selectedPokemon
    });
  }
}
