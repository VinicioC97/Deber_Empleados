import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmpleadosService } from '../../services/empleados/empleados.service';
import { EmpleadoNuevoModelo } from '../../models/empleados/empleado-nuevo.model';

@Component({
  selector: 'app-empleados-registro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './empleados-registro.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmpleadosRegistroComponent {
  private formulario = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private empleadoService = inject(EmpleadosService);

  public idEmpleado: string | null = null;
  public esEdicion = signal<boolean>(false);

  public empleadoFormulario = this.formulario.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    profesion: ['', Validators.required],
    salario: [0, [Validators.required, Validators.min(1)]]
  });

  public constructor() {
    this.idEmpleado = this.route.snapshot.paramMap.get('id');

    if (this.idEmpleado) {
      this.esEdicion.set(true);
      this.cargarEmpleado(this.idEmpleado);
    }
  }

  private cargarEmpleado(id: string): void {
    this.empleadoService.getEmpleadoById(id).subscribe({
      next: (response) => {
        if (response.data) {
          const emp = response.data;
          this.empleadoFormulario.patchValue({
            nombre: String(emp.nombre),
            apellido: String(emp.apellido),
            profesion: String(emp.profesion),
            salario: Number(emp.salario)
          });
        }
      },
      error: (error: any) => {
        console.error('Error al cargar empleado:', error);
        alert('No se pudo cargar la información del empleado.');
        this.router.navigate(['/empleados']);
      }
    });
  }

  public guardar(): void {
    if (this.empleadoFormulario.invalid) {
      this.empleadoFormulario.markAllAsTouched();
      return;
    }

    const empleadoData = this.empleadoFormulario.getRawValue() as EmpleadoNuevoModelo;

    if (this.esEdicion() && this.idEmpleado) {
      this.empleadoService.updateEmpleado(this.idEmpleado, empleadoData).subscribe({
        next: (response) => {
          alert(response.message || 'Empleado actualizado exitosamente');
          this.router.navigate(['/empleados']);
        },
        error: (error: any) => {
          console.error('Error al actualizar empleado:', error);
        }
      });
    } else {
      this.empleadoService.createEmpleado(empleadoData).subscribe({
        next: (response) => {
          alert(response.message || 'Empleado registrado exitosamente');
          this.router.navigate(['/empleados']);
        },
        error: (error: any) => {
          console.error('Error al registrar empleado:', error);
        }
      });
    }
  }
}