import { UploadDropzone } from '../components/UploadDropzone'

function LandingPage() {
    return (
        <div>
            <h1 className="font-medium text-5xl mb-6 max-w-3xl mx-auto text-center">Convert Bank Statements to Any Format</h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto text-center">Transform your bank statements from PDF, CSV, Excel, or any format to the one you need. Fast, secure, and completely free.</p>
            <UploadDropzone />
        </div>
    )
}

export { LandingPage }
