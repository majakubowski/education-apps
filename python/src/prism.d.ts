import type * as Prism from 'prismjs';

declare global {
  interface Window {
    Prism?: Pick<typeof Prism, 'highlightElement' | 'highlightAllUnder'>;
  }
}
