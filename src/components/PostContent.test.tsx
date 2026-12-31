// @vitest-environment jsdom
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import PostContent from './PostContent';

const widget = 'script[src="https://platform.x.com/widgets.js"]';
const link = '<a href="https://x.com/example/status/123">X</a>';

afterEach(() => {
  cleanup();
  document.querySelector(widget)?.remove();
  delete window.twttr;
});

it('leaves plain X links alone', () => {
  render(<PostContent content={link} />);
  expect(document.querySelector(widget)).toBeNull();
});

it('keeps a fallback link and loads embedded posts on first visit and return', () => {
  const content = `<blockquote class="twitter-tweet" data-lang="ja">${link}</blockquote>`;
  const first = render(<PostContent content={content} />);
  expect(first.getByRole('link').getAttribute('href')).toBe('https://x.com/example/status/123');

  const load = vi.fn();
  window.twttr = { widgets: { load } };
  fireEvent.load(document.querySelector(widget)!);
  expect(load).toHaveBeenCalledWith(first.getByRole('article'));

  first.unmount();
  const second = render(<PostContent content={content} />);
  expect(load).toHaveBeenLastCalledWith(second.getByRole('article'));
  expect(document.querySelectorAll(widget)).toHaveLength(1);
});
