import { TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';

describe('PaginationComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent],
    }).compileComponents();
  });

  function createComponent(total: number, pageSize: number) {
    const fixture = TestBed.createComponent(PaginationComponent);
    fixture.componentRef.setInput('total', total);
    fixture.componentRef.setInput('pageSize', pageSize);
    fixture.detectChanges();
    return fixture;
  }

  it('should create', () => {
    const fixture = createComponent(25, 10);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show total results count', () => {
    const fixture = createComponent(25, 10);
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.table-footer__count')?.textContent).toContain('25');
  });

  it('should have page size select with correct options', () => {
    const fixture = createComponent(25, 10);
    const compiled = fixture.nativeElement as HTMLElement;
    const select = compiled.querySelector('.table-footer__select') as HTMLSelectElement;
    expect(select).toBeTruthy();
    expect(select.options.length).toBe(3);
    expect(select.options[0].value).toBe('5');
    expect(select.options[1].value).toBe('10');
    expect(select.options[2].value).toBe('20');
  });

  it('should emit pageSizeChange when select changes', () => {
    const fixture = createComponent(25, 10);
    let emittedSize = 0;
    fixture.componentInstance.pageSizeChange.subscribe((v: number) => emittedSize = v);

    const select = fixture.nativeElement.querySelector('.table-footer__select') as HTMLSelectElement;
    select.value = '20';
    select.dispatchEvent(new Event('change'));

    expect(emittedSize).toBe(20);
  });
});
