function ProgressIndicator() {
    return (
        <div className="flex items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-800 text-gray-400">
                    1
                </div>
                <span className="text-gray-400">Upload</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-800"></div>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">
                    2
                </div>
                <span className="text-white">Convert</span>
            </div>
            <div className="w-16 h-0.5 bg-gray-800"></div>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-800 text-gray-400">
                    3
                </div>
                <span className={"text-gray-400"}>Download</span>
            </div>
        </div>
    )
}

export { ProgressIndicator }