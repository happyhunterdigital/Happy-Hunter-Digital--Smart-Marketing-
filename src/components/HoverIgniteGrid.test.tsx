import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { HoverIgniteGrid } from './HoverIgniteGrid';

describe('HoverIgniteGrid', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders one labelled button per service', () => {
    render(<HoverIgniteGrid />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(6);
    expect(buttons[0]).toHaveAccessibleName('AI Search');
    expect(buttons[1]).toHaveAccessibleName('WhatsApp Flows');
    expect(buttons[2]).toHaveAccessibleName('Local Maps');
  });

  it('auto-cycles the ignited icon every 2.5 seconds', () => {
    render(<HoverIgniteGrid />);
    const buttons = screen.getAllByRole('button');

    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'false');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(buttons[2]).toHaveAttribute('aria-pressed', 'true');
  });

  it('ignites a hovered icon immediately and pauses the cycle', () => {
    render(<HoverIgniteGrid />);
    const buttons = screen.getAllByRole('button');

    fireEvent.mouseEnter(buttons[4]);
    expect(buttons[4]).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(buttons[4]).toHaveAttribute('aria-pressed', 'true');
  });

  it('resumes the cycle when the pointer leaves', () => {
    render(<HoverIgniteGrid />);
    const buttons = screen.getAllByRole('button');

    fireEvent.mouseEnter(buttons[5]);
    fireEvent.mouseLeave(buttons[5]);
    expect(buttons[5]).toHaveAttribute('aria-pressed', 'true');

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true');
  });
});
