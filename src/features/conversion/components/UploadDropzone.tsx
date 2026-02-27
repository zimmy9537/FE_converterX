import { useCallback } from "react";
import { useNavigate } from "react-router"
import { useState } from "react";
import { Upload, ArrowRight } from 'lucide-react';
import { Button } from "../../../ui/components/Button";


function UploadDropzone() {
    const navigate = useNavigate();
    const [isDragging, setIsDragging] = useState(false);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFileUpload(file);
        }
    }, []);

    const handleFileUpload = (file: File) => {
        // Store file in sessionStorage or pass via state
        console.log('File uploaded:', file);
        sessionStorage.setItem('uploadedFile', JSON.stringify({
            name: file.name,
            size: file.size,
            type: file.type
        }));
        navigate('/convert', { state: { file } });
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    }

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileUpload(file);
        }
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className="border-2 border-dashed rounded-2xl p-12 transition-all ${isDragging ? 'border-blue-500 bg-blue-600/10' 
                : 'border-gray-700 hover:border-blue-500/50'}">
                <input
                    id="hero-file-upload"
                    className="hidden"
                    onChange={handleFileInput}
                    accept=".pdf" />
                <label htmlFor="hero-file-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-6">
                        <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center">
                            <Upload className="w-10 h-10 text-blue-500" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl mb-2">Drop your bank statement here</h3>
                            <p className="text-gray-400 mb-4">or click to browse</p>
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                                Upload a document <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                        <p className="text-sm text-gray-500">
                            Supported: PDF, CSV, Excel, QBO, OFX, QFX, JSON, XML
                        </p>
                    </div>
                </label>
            </div>
        </div>
    )
}

export { UploadDropzone }
