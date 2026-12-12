import { afterEach, beforeEach, describe, expect, it, jest, mock } from 'bun:test';

import { cn, debounce } from './utils';

describe('cn', () => {
  it('drops conflicting Tailwind classes and keeps the later one', () => {
    expect(cn('px-4 py-2', 'px-2')).toBe('py-2 px-2');
  });

  it('skips falsy values and joins conditional classes', () => {
    expect(cn('border', false && 'hidden', undefined, 'text-ink')).toBe('border text-ink');
  });

  it('resolves custom theme color conflicts', () => {
    expect(cn('bg-surface text-ink', 'bg-primary')).toBe('text-ink bg-primary');
  });
});

describe('debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('calls the function once after the delay when invoked repeatedly', () => {
    const fn = mock((value: string) => {
      void value;
    });
    const debounced = debounce(fn, 100);

    debounced('first');
    debounced('second');

    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('second');
  });

  it('resets the timer on each invocation', () => {
    const fn = mock(() => {});
    const debounced = debounce(fn, 100);

    debounced();
    jest.advanceTimersByTime(50);
    debounced();
    jest.advanceTimersByTime(50);

    expect(fn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(50);

    expect(fn).toHaveBeenCalledTimes(1);
  });
});
