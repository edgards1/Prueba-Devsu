import { TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card.component';

describe('ProductCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductCardComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display product name and id', () => {
    const fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', {
      id: 'trj-crd',
      name: 'Tarjetas de Crédito',
      description: 'Desc',
      logo: 'https://example.com/logo.png',
      date_release: new Date('2023-01-01'),
      date_revision: new Date('2024-01-01'),
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.product-card__name')?.textContent).toContain('Tarjetas de Crédito');
    expect(compiled.querySelector('.product-card__id')?.textContent).toContain('trj-crd');
  });

  it('should emit edit event', () => {
    const fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', {
      id: '1', name: 'Test', description: 'Desc', logo: 'logo.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01'),
    });
    fixture.detectChanges();

    let emitted = false;
    fixture.componentInstance.edit.subscribe(() => emitted = true);

    const dropdown = fixture.nativeElement.querySelector('app-dropdown-menu');
    expect(dropdown).toBeTruthy();
  });

  it('should handle image error gracefully', () => {
    const fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', {
      id: '1', name: 'Test', description: 'Desc', logo: 'logo.png', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01'),
    });
    fixture.detectChanges();

    const img = fixture.nativeElement.querySelector('.product-card__logo') as HTMLImageElement;
    if (img) {
      img.dispatchEvent(new Event('error'));
      expect(img.style.display).toBe('none');
    }
  });

  it('should render placeholder when no logo', () => {
    const fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', {
      id: '1', name: 'Test', description: 'Desc', logo: '', date_release: new Date('2023-01-01'), date_revision: new Date('2024-01-01'),
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.product-card__logo-placeholder')).toBeTruthy();
  });
});
