import { ProgressIndicator } from "../components/ProgressIndicator"

function ConvertPage() {
    return (
        <div>
            <h1 className="text-3xl font-semibold mb-6 max-w-3xl mx-auto text-center">Bank Statement Converter</h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto text-center">Select the format you want to convert it to</p>
            <ProgressIndicator />
        </div>
    )
}

export { ConvertPage }