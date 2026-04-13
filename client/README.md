This template provides a minimal setup to get React working in Vite with HMR (Hot Module Replacement) and basic ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react) – uses Oxc
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react-swc) – uses SWC

The React Compiler is not enabled in this template due to its impact on development and build performance. To enable it, refer to:
https://react.dev/learn/react-compiler/installation

For production applications, it is recommended to use TypeScript with type-aware lint rules enabled. Check out the TypeScript template:
https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts

You can integrate TypeScript along with:
https://typescript-eslint.io