import { TestBed } from '@angular/core/testing';
import { ConfirmModalComponent } from './confirm-modal.component';

describe('ConfirmModalComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmModalComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not be visible initially', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal-overlay')).toBeFalsy();
  });

  it('should show modal when visible is true', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.componentRef.setInput('visible', true);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal-overlay')).toBeTruthy();
  });

  it('should display product name in message', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.componentRef.setInput('visible', true);
    fixture.componentRef.setInput('productName', 'Tarjeta Platinum');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal__message')?.textContent).toContain('Tarjeta Platinum');
  });

  it('should emit cancel when Cancelar button clicked', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.componentRef.setInput('visible', true);
    fixture.detectChanges();

    let emitted = false;
    fixture.componentInstance.cancel.subscribe(() => emitted = true);

    const cancelBtn = fixture.nativeElement.querySelector('.modal__btn--cancel') as HTMLButtonElement;
    cancelBtn.click();
    expect(emitted).toBe(true);
  });

  it('should emit confirm when Confirmar button clicked', () => {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.componentRef.setInput('visible', true);
    fixture.detectChanges();

    let emitted = false;
    fixture.componentInstance.confirm.subscribe(() => emitted = true);

    const confirmBtn = fixture.nativeElement.querySelector('.modal__btn--confirm') as HTMLButtonElement;
    confirmBtn.click();
    expect(emitted).toBe(true);
  });
});