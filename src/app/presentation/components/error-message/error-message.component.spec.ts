import { TestBed } from '@angular/core/testing';
import { ErrorMessageComponent } from './error-message.component';

describe('ErrorMessageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorMessageComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ErrorMessageComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not display when message is empty', () => {
    const fixture = TestBed.createComponent(ErrorMessageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.error-message')).toBeFalsy();
  });

  it('should display error when message is provided', () => {
    const fixture = TestBed.createComponent(ErrorMessageComponent);
    fixture.componentRef.setInput('message', 'Campo inválido');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const errorEl = compiled.querySelector('.error-message');
    expect(errorEl).toBeTruthy();
    expect(errorEl?.textContent).toContain('Campo inválido');
  });
});
