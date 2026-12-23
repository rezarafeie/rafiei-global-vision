import 'react';

// React 18 passes `inert` through to the page but its types do not list it yet.
declare module 'react' {
  interface HTMLAttributes<T> {
    inert?: '';
  }
}
