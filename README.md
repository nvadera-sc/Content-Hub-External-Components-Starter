# Content Hub External Components Starter

This is a starter project intended to help in the development of external components for Content Hub. It supports creating react components and testing them within storybook (including mocking HTTP calls - see `/src/modules/ClientExample`).

The project is also configured for Tailwind v4 and shadcn/ui.

Stylesheet conventions:
- Only `*.module.css` files are CSS Modules (hashed class names). Start them with `@reference "../../styles/globals.css";` (adjust the path) to use `@apply` without duplicating Tailwind output.
- Any other `.css` file is global and keeps its class names, as needed by Tailwind/shadcn utilities.
- `src/styles/globals.css` holds the Tailwind utilities and shadcn theme tokens. It is automatically prepended to every module entry in webpack and imported in Storybook's `preview.ts`; do not import it from components.
- Full Tailwind Preflight is deliberately omitted. A minimal border/box-sizing reset applies only to `[data-slot]` elements, their descendants and pseudo-elements (including portalled menus). Border utilities override these base defaults. Keep additional resets scoped to components rather than the host page.

The original version of this repository has now been [archived](https://github.com/nvadera-sc/Content-Hub-External-Components-Starter-v1).

## Develop

The `src` directory contains the following directories:
| Directory | Usage |
|------------|----------------------------------------|
| components | Pure react components |
| lib | Non-react component files |
| modules | Content Hub external component modules |

Components can be hosted during development by running:

```
npm run serve
```

This will host the modules, by default at `http://localhost:8080`.
On startup, the terminal also lists the URL for each module's JavaScript entrypoint.

Serving locally suppresses webpack's bundle-size warnings only. Production builds (`npm run build` and `npm run build:portal`) retain webpack's default size limits and warnings.

You can also develop using storybook (see below).

### Modules

Creating an External Component (module) can be as simple as creating a sub-directory of `modules` with an `index.tsx` file with the following contents:

```typescript
import createModule from "../../lib/createModule";
export default createModule(() => <p>Hello World!</p>);
```

The `createModule` function takes a callback that takes an `IModuleProps` object, and returns a `ReactNode`. For example:

```typescript
import { IModuleProps } from "../../lib/types";
import createModule from "../../lib/createModule";

export default createModule(SimpleModule);
const  SimpleModule = ({ user, createClient }: IModuleProps) => {
  return <div>Username: {user.userName}</div>;
}
```

This pattern is implemented in `/src/modules/ContextExample`.

### Components

The project is configured to use [Sitecore Blok](https://blok.sitecore.com/) components, with Tailwind v4 and the Radix-based shadcn setup (`radix-nova` in `components.json`). Follow the Blok documentation to add components from its registry.

The `src/components` folder holds reusable React components for use in modules, with Blok/shadcn components in `src/components/ui`. Import these into your modules using the `@/components/ui/...` alias.

Shared theme tokens and styles live in `src/styles/globals.css`, which is automatically included in every module bundle and in Storybook. No additional global stylesheet import is needed in individual components. A minimal border/box-sizing reset is scoped to `data-slot` component trees to avoid resetting the Content Hub host page.

## Test

Storybook can be used to develop and test components and modules without needing a Content Hub instance. See the examples for this usage.

Run storybook by calling

```
npm run storybook
```

## Deploy

To build the modules, run

```
npm run build
```

This will populate the `dist` directory, which can now be deployed.

Alternatively run:

```
npm run build:portal
```

Which will build the modules with all their dependencies in one files, so that they can be uploaded as portal assets.
