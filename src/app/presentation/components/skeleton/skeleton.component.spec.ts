import { TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton.component';

describe('SkeletonComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkeletonComponent],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SkeletonComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have card type by default', () => {
    const fixture = TestBed.createComponent(SkeletonComponent);
    expect(fixture.componentInstance.type()).toBe('card');
  });

  it('should apply card class for card type', () => {
    const fixture = TestBed.createComponent(SkeletonComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.skeleton--card')).toBeTruthy();
  });
});
