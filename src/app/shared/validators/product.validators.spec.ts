import { FormControl } from '@angular/forms';
import { dateReleaseValidator, dateRevisionValidator } from './product.validators';

describe('dateReleaseValidator', () => {
  const validator = dateReleaseValidator();

  it('should return null for future date', () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    const control = new FormControl(future.toISOString().split('T')[0]);
    expect(validator(control)).toBeNull();
  });

  it('should return null for current date', () => {
    const today = new Date();
    const control = new FormControl(today.toISOString().split('T')[0]);
    expect(validator(control)).toBeNull();
  });

  it('should return error for past date', () => {
    const past = new Date();
    past.setFullYear(past.getFullYear() - 1);
    const control = new FormControl(past.toISOString().split('T')[0]);
    expect(validator(control)).toEqual({ dateRelease: true });
  });

  it('should return null for empty value', () => {
    const control = new FormControl('');
    expect(validator(control)).toBeNull();
  });
});

describe('dateRevisionValidator', () => {
  it('should return null when revision is exactly one year after release', () => {
    const releaseDate = '2023-01-15';
    const validator = dateRevisionValidator(() => releaseDate);
    const revisionDate = '2024-01-15';
    const control = new FormControl(revisionDate);
    expect(validator(control)).toBeNull();
  });

  it('should return error when revision is not exactly one year after release', () => {
    const releaseDate = '2023-01-15';
    const validator = dateRevisionValidator(() => releaseDate);
    const revisionDate = '2024-06-15';
    const control = new FormControl(revisionDate);
    expect(validator(control)).toEqual({ dateRevision: true });
  });

  it('should return null when value is empty', () => {
    const validator = dateRevisionValidator(() => '2023-01-15');
    const control = new FormControl('');
    expect(validator(control)).toBeNull();
  });

  it('should return null when release date is null', () => {
    const validator = dateRevisionValidator(() => null);
    const control = new FormControl('2024-01-15');
    expect(validator(control)).toBeNull();
  });
});
