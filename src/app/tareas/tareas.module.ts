import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { TareasRoutingModule } from './tareas-routing.module'
import { ListaComponent } from './lista/lista.component'
import { DetalleComponent } from './detalle/detalle.component'

@NgModule({
  imports: [NativeScriptCommonModule, TareasRoutingModule],
  declarations: [ListaComponent, DetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TareasModule {}
