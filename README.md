# Lavreish Spa - Angular Migration

This repository contains the source code for the **Lavreish** spa and massage center website.

It has been completely rewritten from a legacy React/Lovable application to a modern **Angular 19** standalone application.

## Key Features & Best Practices

- **Angular 19 Standalone**: No `NgModules`. Fully standalone components.
- **Signals**: State management for bilingual support (`I18nService`) and theme direction using Angular Signals (`signal`, `computed`, `effect`).
- **Reactive Forms**: The booking form uses strict, type-safe Angular `ReactiveFormsModule` with custom validation (required fields, email patterns).
- **Deferrable Views**: The booking section is loaded lazily using `@defer (on viewport)`, keeping the initial bundle size small and improving initial load performance.
- **Modern Control Flow**: Uses `@if` and `@for` syntax instead of legacy `*ngIf`/`*ngFor`.
- **CSS Grid & OKLCH**: Built with a custom, highly responsive CSS framework without heavy external UI libraries like Tailwind.
- **Type Safety**: Avoids implicit `any` and strictly types configuration objects and translation dictionaries.

## Development server

To start a local development server, run:

```bash
npm run start
```
or 
```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.
