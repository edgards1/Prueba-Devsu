import { TestBed } from '@angular/core/testing';
import { SearchBarComponent } from './search-bar.component';

describe('SearchBarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SearchBarComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have required query model', () => {
    const fixture = TestBed.createComponent(SearchBarComponent);
    expect(fixture.componentInstance.query).toBeDefined();
  });

  it('should render search input with placeholder Search...', () => {
    const fixture = TestBed.createComponent(SearchBarComponent);
    fixture.componentRef.setInput('query', '');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const input = compiled.querySelector('.search-bar') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('Search...');
  });

  it('should show clear button when query has value', () => {
    const fixture = TestBed.createComponent(SearchBarComponent);
    fixture.componentRef.setInput('query', 'test');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.search-clear')).toBeTruthy();
  });

  it('should clear the search when clear button clicked', () => {
    const fixture = TestBed.createComponent(SearchBarComponent);
    fixture.componentRef.setInput('query', 'test');
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const clearFn = vi.spyOn(component, 'onClear');
    const clearBtn = fixture.nativeElement.querySelector('.search-clear') as HTMLButtonElement;
    clearBtn.click();
    expect(clearFn).toHaveBeenCalled();
  });
});
