import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-reserva',
  templateUrl: 'reserva.page.html',
  styleUrls: ['reserva.page.scss'],
  imports: [ReactiveFormsModule, IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonTitle, IonToolbar],
})
export class ReservaPage {
  private readonly formBuilder = inject(FormBuilder);

  readonly fechaMinima = this.obtenerFechaActual();

  private readonly fechaNoAnterior: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const fecha = control.value as string;
    return fecha && fecha < this.fechaMinima ? { fechaAnterior: true } : null;
  };

  readonly reservaForm = this.formBuilder.group({
    nombre: ['', [Validators.required]],
    fechaIngreso: ['', [Validators.required, this.fechaNoAnterior]],
    noches: [null as number | null, [Validators.required, Validators.min(1)]],
    habitacion: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
  });

  public reservar(): void {
    if (this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      return;
    }

    console.log('Reserva registrada:', this.reservaForm.getRawValue());
    this.reservaForm.reset();
  }

  public esInvalido(control: string): boolean {
    const campo = this.reservaForm.get(control);
    return Boolean(campo?.invalid && campo.touched);
  }

  public tieneError(control: string, error: string): boolean {
    const campo = this.reservaForm.get(control);
    return Boolean(campo?.hasError(error) && campo.touched);
  }

  private obtenerFechaActual(): string {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }
}
