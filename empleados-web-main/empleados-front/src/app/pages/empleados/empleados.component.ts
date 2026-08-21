import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmpleadosService } from '../../services/empleados/empleados.service';
import { EmpleadosModelLista } from '../../models/empleados/empleados-lista.model';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './empleados.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmpleadosComponent {
  private empleadosService = inject(EmpleadosService);
  public empleados = signal<EmpleadosModelLista[]>([]);

  public constructor() {
    this.obtenerEmpleados();
  }

  public obtenerEmpleados(): void {
    this.empleadosService.getEmpleados().subscribe({
      next: (response) => {
        this.empleados.set(response.data);
      },
      error: (error: any) => {
        console.error('Error al obtener empleados:', error);
      }
    });
  }

  public borrarEmpleado(id?: any): void {
    if (!id) return;

    if (confirm('¿Estás seguro de que deseas eliminar este empleado?')) {
      this.empleadosService.deleteEmpleado(id).subscribe({
        next: () => {
          this.obtenerEmpleados();
        },
        error: (error: any) => {
          console.error('Error al eliminar empleado:', error);
        }
      });
    }
  }
}