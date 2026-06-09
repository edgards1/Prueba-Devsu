import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateReleaseValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const [year, month, day] = control.value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today ? null : { dateRelease: true };
  };
}

export function dateRevisionValidator(dateRelease: () => string | null): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value || !dateRelease()) return null;
    const release = new Date(dateRelease()!);
    const revision = new Date(control.value);
    const expectedRevision = new Date(release);
    expectedRevision.setFullYear(expectedRevision.getFullYear() + 1);
    return revision.getTime() === expectedRevision.getTime() ? null : { dateRevision: true };
  };
}
