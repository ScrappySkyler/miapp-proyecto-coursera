import { Injectable } from '@angular/core'

export interface Tarea {
  id: number
  titulo: string
  detalle: string
}

@Injectable({ providedIn: 'root' })
export class TareasService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Instalar NativeScript', detalle: 'Configurar CLI y Android SDK.' },
    { id: 2, titulo: 'Crear el módulo', detalle: 'Módulo de tareas con su ruteo.' },
    { id: 3, titulo: 'Probar la app', detalle: 'Ejecutar en emulador o teléfono.' },
  ]

  obtenerTodas(): Tarea[] {
    return this.tareas
  }

  obtenerPorId(id: number): Tarea | undefined {
    return this.tareas.find((t) => t.id === id)
  }
}
