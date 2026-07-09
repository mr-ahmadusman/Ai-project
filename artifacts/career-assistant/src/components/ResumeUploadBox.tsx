import { useState, useRef } from 'react';
import { UploadCloud, File, X, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface ResumeUploadBoxProps {
  onUpload: (file: File) => void;
  isProcessing?: boolean;
}

export function ResumeUploadBox({ onUpload, isProcessing = false }: ResumeUploadBoxProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(selectedFile.type)) {
      alert('Please upload a PDF or DOCX file.');
      return;
    }
    
    setFile(selectedFile);
    
    // Simulate upload progress
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          onUpload(selectedFile);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const removeFile = () => {
    setFile(null);
    setUploadProgress(0);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      {!file ? (
        <div 
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
            dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50"
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx"
            onChange={handleChange}
          />
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <UploadCloud size={24} />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-foreground">Upload your resume</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Drag and drop your PDF or DOCX file here, or click to browse
          </p>
          <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}>
            Select File
          </Button>
        </div>
      ) : (
        <div className="border rounded-xl p-4 bg-card shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <File size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold truncate text-foreground">{file.name}</h4>
              <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            {uploadProgress < 100 ? (
              <div className="text-sm font-medium text-primary">{uploadProgress}%</div>
            ) : !isProcessing ? (
              <button onClick={removeFile} className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                <X size={18} />
              </button>
            ) : (
              <CheckCircle2 size={20} className="text-emerald-500" />
            )}
          </div>
          
          {(uploadProgress < 100 || isProcessing) && (
            <div className="mt-4">
              <Progress value={isProcessing ? undefined : uploadProgress} className="h-2" />
              {isProcessing && <p className="text-xs text-center mt-2 text-muted-foreground animate-pulse">Analyzing resume...</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
