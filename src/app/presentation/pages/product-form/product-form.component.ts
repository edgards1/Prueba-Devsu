import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AsyncValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { debounceTime, map, switchMap, first } from 'rxjs/operators';
import { ProductService } from '../../services/product.service';
import { LoadingService } from '../../../core/utils/loading.service';
import { NotificationService } from '../../../core/utils/notification.service';
import { ErrorMessageComponent } from '../../components/error-message/error-message.component';
import { SkeletonComponent } from '../../components/skeleton/skeleton.component';
import { dateReleaseValidator, dateRevisionValidator } from '../../../shared/validators/product.validators';
import { VALIDATION_MESSAGES } from '../../../shared/constants/api.constants';

export function idExistsValidator(service: ProductService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value || control.value.length < 3) return of(null);
    return of(control.value).pipe(
      debounceTime(400),
      switchMap((id) => service.verifyProductIdUseCase.execute(id)),
      map((exists) => (exists ? { idExists: true } : null)),
      first()
    );
  };
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorMessageComponent, SkeletonComponent],
  template: `
    <div class="page">
      @if (isEdit() && loadingService.loading()) {
        <app-skeleton type="form" />
      } @else {
        <form class="form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
          <div class="form__header">
            <button type="button" class="btn btn--back" (click)="goBack()" aria-label="Volver">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <h1 class="form__title">{{ isEdit() ? 'Editar' : 'Agregar' }} Producto</h1>
          </div>

          <div class="form__grid">
            <div class="form__field">
              <label class="form__label" for="id">ID</label>
              <input
                id="id"
                class="form__input"
                [class.form__input--error]="hasError('id')"
                [class.form__input--loading]="form.get('id')?.pending"
                type="text"
                formControlName="id"
                placeholder="Ej: 1"
              />
              <app-error-message [message]="getErrorMessage('id')" />
            </div>

            <div class="form__field">
              <label class="form__label" for="name">Nombre</label>
              <input
                id="name"
                class="form__input"
                [class.form__input--error]="hasError('name')"
                type="text"
                formControlName="name"
                placeholder="Nombre del producto"
              />
              <app-error-message [message]="getErrorMessage('name')" />
            </div>

            <div class="form__field">
              <label class="form__label" for="description">Descripción</label>
              <textarea
                id="description"
                class="form__input form__textarea"
                [class.form__input--error]="hasError('description')"
                formControlName="description"
                placeholder="Descripción del producto"
                rows="1"
              ></textarea>
              <app-error-message [message]="getErrorMessage('description')" />
            </div>

            <div class="form__field">
              <label class="form__label" for="logo">Logo</label>
              <input
                id="logo"
                class="form__input"
                [class.form__input--error]="hasError('logo')"
                type="text"
                formControlName="logo"
                placeholder="URL del logo"
              />
              <app-error-message [message]="getErrorMessage('logo')" />
            </div>

            <div class="form__field">
              <label class="form__label" for="date_release">Fecha de Liberación</label>
              <input
                id="date_release"
                class="form__input"
                [class.form__input--error]="hasError('date_release')"
                type="date"
                formControlName="date_release"
              />
              <app-error-message [message]="getErrorMessage('date_release')" />
            </div>

            <div class="form__field">
              <label class="form__label" for="date_revision">Fecha de Revisión</label>
              <input
                id="date_revision"
                class="form__input"
                [class.form__input--error]="hasError('date_revision')"
                type="date"
                formControlName="date_revision"
              />
              <app-error-message [message]="getErrorMessage('date_revision')" />
            </div>
          </div>

          <div class="form__actions">
            <button type="button" class="btn btn--secondary" (click)="onReset()">
              Reiniciar
            </button>
            <button type="submit" class="btn btn--primary" [disabled]="form.invalid || submitting()">
              @if (submitting()) {
                <svg class="btn__spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10" stroke-dasharray="31.4 31.4" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.6s" repeatCount="indefinite"/></circle></svg>
              }
              {{ isEdit() ? (submitting() ? 'Editando...' : 'Editar') : (submitting() ? 'Agregando...' : 'Agregar') }}
            </button>
          </div>
        </form>
      }
    </div>

    <div class="toast-container">
      @for (notif of notificationService.notifications(); track notif.id) {
        <div
          class="toast"
          [class.toast--error]="notif.type === 'error'"
          [class.toast--success]="notif.type === 'success'"
          role="alert"
          (click)="notificationService.dismiss(notif.id)"
        >
          <span class="toast__icon">
            @if (notif.type === 'success') {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            } @else {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            }
          </span>
          <span class="toast__message">{{ notif.message }}</span>
          <div class="toast__progress"></div>
        </div>
      }
    </div>
  `,
  styleUrl: './product-form.component.css',
})
export class ProductFormPage implements OnInit {
  readonly isEdit = signal(false);
  readonly submitting = signal(false);
  private productId: string | null = null;

  readonly form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    readonly productService: ProductService,
    readonly loadingService: LoadingService,
    readonly notificationService: NotificationService
  ) {
    this.form = this.fb.group({
      id: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
        [idExistsValidator(productService)],
      ],
      name: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      logo: ['', Validators.required],
      date_release: ['', [Validators.required, dateReleaseValidator()]],
      date_revision: ['', [Validators.required, dateRevisionValidator(() => this.form?.get('date_release')?.value ?? null)]],
    });
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.isEdit.set(true);
      this.loadProductForEdit(this.productId);
      this.form.get('id')?.clearAsyncValidators();
      this.form.get('id')?.disable();
    }

    this.form.get('date_release')?.valueChanges.subscribe(() => {
      this.form.get('date_revision')?.updateValueAndValidity();
      this.updateRevisionDate();
    });
  }

  private async loadProductForEdit(id: string): Promise<void> {
    this.loadingService.show();
    try {
      const product = await this.productService.getProductById(id);
      if (product) {
        this.form.patchValue({
          id: product.id,
          name: product.name,
          description: product.description,
          logo: product.logo,
          date_release: product.date_release.toString().split('T')[0],
          date_revision: product.date_revision.toString().split('T')[0],
        });
      }
    } catch {
      this.notificationService.showError('Error al cargar el producto');
      this.router.navigate(['/']);
    } finally {
      this.loadingService.hide();
    }
  }

  private updateRevisionDate(): void {
    const releaseDate = this.form.get('date_release')?.value;
    if (releaseDate) {
      const date = new Date(releaseDate);
      date.setFullYear(date.getFullYear() + 1);
      const revisionDate = date.toISOString().split('T')[0];
      this.form.get('date_revision')?.setValue(revisionDate, { emitEvent: false });
    }
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const formValue = this.form.getRawValue();
    const product = {
      id: formValue.id,
      name: formValue.name,
      description: formValue.description,
      logo: formValue.logo,
      date_release: formValue.date_release,
      date_revision: formValue.date_revision,
    };

    let success: boolean;
    if (this.isEdit()) {
      success = await this.productService.updateProduct(this.productId!, product);
    } else {
      success = await this.productService.createProduct(product);
    }

    this.submitting.set(false);
    if (success) {
      this.router.navigate(['/']);
    }
  }

  onReset(): void {
    if (this.isEdit() && this.productId) {
      this.loadProductForEdit(this.productId);
    } else {
      this.form.reset();
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  hasError(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && control.touched;
  }

  getErrorMessage(field: string): string {
    const control = this.form.get(field);
    if (!control || !control.touched || !control.errors) return '';

    const errors = control.errors;

    if (field === 'id') return VALIDATION_MESSAGES.INVALID('ID');
    if (errors['required']) return VALIDATION_MESSAGES.REQUIRED(field);
    if (errors['minlength']) return VALIDATION_MESSAGES.MIN_LENGTH(errors['minlength'].requiredLength);
    if (errors['maxlength']) return VALIDATION_MESSAGES.MAX_LENGTH(errors['maxlength'].requiredLength);
    if (errors['dateRelease']) return VALIDATION_MESSAGES.DATE_RELEASE;
    if (errors['dateRevision']) return VALIDATION_MESSAGES.DATE_REVISION;
    if (errors['idExists']) return VALIDATION_MESSAGES.ID_EXISTS;

    return '';
  }
}
