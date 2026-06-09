import { TestBed } from '@angular/core/testing';
import { DropdownMenuComponent } from './dropdown-menu.component';

describe('DropdownMenuComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropdownMenuComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(DropdownMenuComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should be closed initially', () => {
    const fixture = TestBed.createComponent(DropdownMenuComponent);
    expect(fixture.componentInstance.isOpen()).toBe(false);
  });

  it('should open menu on trigger click', () => {
    const fixture = TestBed.createComponent(DropdownMenuComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector('.dropdown__trigger') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.isOpen()).toBe(true);
  });

  it('should emit edit event when edit clicked', () => {
    const fixture = TestBed.createComponent(DropdownMenuComponent);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();

    let emitted = false;
    fixture.componentInstance.edit.subscribe(() => emitted = true);

    const compiled = fixture.nativeElement as HTMLElement;
    const editBtn = compiled.querySelector('.dropdown__item') as HTMLButtonElement;
    editBtn.click();
    fixture.detectChanges();

    expect(emitted).toBe(true);
    expect(fixture.componentInstance.isOpen()).toBe(false);
  });

  it('should emit delete event when delete clicked', () => {
    const fixture = TestBed.createComponent(DropdownMenuComponent);
    fixture.componentInstance.isOpen.set(true);
    fixture.detectChanges();

    let emitted = false;
    fixture.componentInstance.delete.subscribe(() => emitted = true);

    const compiled = fixture.nativeElement as HTMLElement;
    const deleteBtn = compiled.querySelector('.dropdown__item--danger') as HTMLButtonElement;
    deleteBtn.click();
    fixture.detectChanges();

    expect(emitted).toBe(true);
    expect(fixture.componentInstance.isOpen()).toBe(false);
  });
});
