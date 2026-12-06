import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Tarea, TareasService } from '../../services/tareas.service'

@Component({
  selector: 'Detalle',
  standalone: false,
  templateUrl: './detalle.component.html',
})
export class DetalleComponent {
  tarea?: Tarea

  constructor(route: ActivatedRoute, tareasService: TareasService, private router: RouterExtensions) {
    this.tarea = tareasService.obtenerPorId(Number(route.snapshot.params['id']))
  }

  volver(): void {
    this.router.back()
  }
}
