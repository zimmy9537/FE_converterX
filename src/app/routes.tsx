import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import { LandingPage } from '../features/conversion/pages/LandingPage'
import { ConvertPage } from '../features/conversion/pages/ConvertPage'

function PlaceholderPage({ title }: { title: string }) {
    return (
        <section className="py-12">
            <h1 className="section-title text-4xl">{title}</h1>
            <p className="section-subtitle mt-3 text-base">This page is ready for implementation.</p>
        </section>
    )
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { index: true, element: <LandingPage /> },
            { path: 'pricing', element: <PlaceholderPage title="Pricing" /> },
            { path: 'login', element: <PlaceholderPage title="Login" /> },
            { path: 'register', element: <PlaceholderPage title="Register" /> },
            { path: 'convert', element: <ConvertPage /> },
        ],
    },
])

export { router }