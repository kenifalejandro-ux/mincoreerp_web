// src/App.tsx
import { RouterProvider, type DataRouter } from 'react-router'

export default function App({ router }: { router: DataRouter }) { return <RouterProvider router={router} /> }
