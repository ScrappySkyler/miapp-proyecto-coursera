import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, isAndroid } from '@nativescript/core'
import { Tarea, TareasService } from '../../services/tareas.service'

@Component({
  selector: 'Lista',
  standalone: false,
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css'],
})
export class ListaComponent {
  tareas: Tarea[]
  plataforma = 'iOS'

  constructor(tareasService: TareasService, private router: RouterExtensions) {
    this.tareas = tareasService.obtenerTodas()
    // Solo se asigna en Android
    if (isAndroid) {
      this.plataforma = 'Android'
    }
  }

  abrirMenu(): void {
    const drawer = Application.getRootView() as any
    drawer.showDrawer()
  }

  verDetalle(id: number): void {
    this.router.navigate(['/tareas/detalle', id])
  }
}
