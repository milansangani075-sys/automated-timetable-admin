# Timetable Frontend (Admin Dashboard)

An automated timetable generator for Frankfurt University of Applied Sciences (Thesis Project).

## Table of Contents

- [Admin](#admin)
- [Description](#description)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development Server](#development-server)
- [Code Scaffolding](#code-scaffolding)
- [Building](#building)
- [Running Unit Tests](#running-unit-tests)
- [Running End-to-End Tests](#running-end-to-end-tests)
- [Linting](#linting)
- [Deployment](#deployment)
- [Folder Structure](#folder-structure)
- [Configuration](#configuration)
- [Technology Stack](#technology-stack)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Admin

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version **14.2.13**.

## Description

The **Timetable Frontend** serves as an admin dashboard for an automated timetable generator designed specifically for Frankfurt University of Applied Sciences. This project is developed as part of a thesis to streamline schedule creation and management.

## Prerequisites

- **Node.js**: v18.19.1
- **npm**: v9.2.0 (or yarn)
- **Angular CLI**: v14.2.13

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/username/timetable-frontend.git
   cd timetable-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

## Development Server

Run the development server:

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

## Code Scaffolding

Generate new code with the CLI:

```bash
ng generate component <component-name>
# or
ng generate directive|pipe|service|class|guard|interface|enum|module <name>
```

## Building

Build the project for production (output in `dist/`):

```bash
ng build --configuration production
```

## Running Unit Tests

Execute unit tests via [Karma](https://karma-runner.github.io):

```bash
ng test
```

## Running End-to-End Tests

Execute end-to-end tests via your chosen platform (e.g., Protractor, Cypress):

```bash
ng e2e
```

*Install and configure an E2E testing package before use.*

## Linting

Run the Angular linter:

```bash
ng lint
```

## Deployment

Describe your deployment process. Example:

```bash
ng build --configuration production
# Copy contents of dist/ to your web server or CDN
```

## Folder Structure

```text
src/
├── app/               # Main application module
│   ├── components/    # Reusable UI components
│   ├── services/      # Injectable services
│   ├── models/        # Data models/interfaces
│   └── app.module.ts
├── assets/            # Static assets (images, fonts)
├── environments/      # Environment configurations
└── index.html         # Main HTML entry point
```

## Configuration

List any environment variables or configuration files here. For example:

```bash
API_BASE_URL=http://localhost:8000/api/v1
```

## Technology Stack

- Angular: **14.3.0**
- Angular CLI: **14.2.13**
- Angular CDK: **14.2.7**
- TypeScript: **4.7.4**
- RxJS: **7.5.7**
- Node.js: **18.19.1**
- npm: **9.2.0**

## Usage

Provide examples or code snippets showing how to interact with the admin dashboard and API endpoints, for example:

```ts
// Load timetable data
this.timetableService.getSchedule('WS2025');
```