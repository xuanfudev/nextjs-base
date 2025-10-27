# XinK Group FE

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

This project uses Atomic Design for its component structure. You can find the components in `core/components`:

-   **`atoms`**: The smallest, indivisible UI elements (e.g., `Button`, `Input`).
-   **`molecules`**: Simple groups of atoms (e.g., a search form with an input and a button).
-   **`organisms`**: More complex components composed of molecules and/or atoms (e.g., a site header).
-   **`templates`**: Page-level objects that place components into a layout.
-   **`pages`**: Specific instances of templates with real, representative content.

## Libraries Used

### Styling: Tailwind CSS

This project uses [Tailwind CSS](https://tailwindcss.com), a utility-first CSS framework. Styles are applied by adding class names directly to your components.

For more complex or reusable style combinations, you can use `class-variance-authority` as seen in the `core/components/atoms/button.tsx` file.

### UI Components: shadcn/ui

This project uses [shadcn/ui](https://ui.shadcn.com) for its component library. It is a collection of reusable components that you can copy and paste into your apps.

To add a new component, run the following command:

```bash
npx shadcn-ui@latest add [component-name]
```

This will add the component to the `core/components` directory.

### State Management: Redux Toolkit

We use [Redux Toolkit](https://redux-toolkit.js.org) for global state management.

-   **Store**: The Redux store is configured in `core/store/store.ts`.
-   **Slices**: To add a new piece of state, create a new slice in the `core/store/slices` directory. A slice is a collection of reducer logic and actions for a single feature. See `core/store/slices/counterSlice.ts` for an example.
-   **Usage in Components**: To access the state in your components, you can use the `useSelector` and `useDispatch` hooks from `react-redux`.

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/core/store/store';
import { increment } from '@/core/store/slices/counterSlice';

function MyComponent() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
    </div>
  );
}
```

### Data Fetching: Axios

[Axios](https://axios-http.com) is used for making HTTP requests.

A pre-configured Axios instance is available at `core/lib/api.ts`. This instance can be used for making API calls throughout the application.

```tsx
import api from '@/core/lib/api';

async function fetchData() {
  try {
    const response = await api.get('/users');
    console.log(response.data);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}
```

## Learn More

To learn more about Next.js, take a look at the following resources:

-   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
-   [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.