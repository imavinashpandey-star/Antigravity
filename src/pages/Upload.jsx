import { useState, useRef } from 'react'
import { Upload as UploadIcon, File, X, CheckCircle, Info } from 'lucide-react'
import Toast from '../components/Toast'

export default function Upload() {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (newFiles) => {
    const validTypes = ['application/pdf', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    const validFiles = Array.from(newFiles).filter(file => validTypes.includes(file.type));
    
    if (validFiles.length < newFiles.length) {
      setToast({ message: "Some files were rejected. Only PDF, PPT, and DOC files are allowed.", type: "error" });
    }
    
    setFiles(prev => [...prev, ...validFiles].slice(0, 5)); // Max 5 files
  };

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (files.length === 0) {
      setToast({ message: "Please select at least one file to upload.", type: "error" });
      return;
    }
    
    setIsUploading(true);
    // Mock upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(0);
          setFiles([]);
          setToast({ message: "Notes uploaded successfully! They are now available to the community.", type: "success" });
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 min-h-[calc(100vh-200px)]">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">Upload Study Material</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Share your knowledge and help thousands of students learn better.</p>
      </div>

      <div className="bg-white dark:bg-darkcard rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Drag & Drop Zone */}
            <div className="md:col-span-2">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Upload Files</h3>
              <div 
                className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
                  dragActive ? 'border-primary bg-primary/5 dark:bg-primary/10' : 'border-slate-300 dark:border-slate-700 hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  accept=".pdf,.ppt,.pptx,.doc,.docx"
                  onChange={handleChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-full">
                    <UploadIcon size={32} />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-slate-900 dark:text-white">Drag & drop files here, or click to browse</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Supports PDF, PPT, PPTX, DOCX (Max 10MB per file)</p>
                  </div>
                </div>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-3">
                        <File className="text-primary" size={20} />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate max-w-[200px] sm:max-w-xs">{file.name}</span>
                        <span className="text-xs text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                      </div>
                      {!isUploading && (
                        <button type="button" onClick={() => removeFile(idx)} className="text-slate-400 hover:text-red-500 transition-colors">
                          <X size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Form Fields */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject Name *</label>
              <input required type="text" className="input-field" placeholder="e.g. Data Structures" disabled={isUploading} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Branch *</label>
              <select required className="input-field cursor-pointer" disabled={isUploading}>
                <option value="">Select Branch</option>
                <option value="CSE">Computer Science (CSE)</option>
                <option value="ECE">Electronics (ECE)</option>
                <option value="ME">Mechanical (ME)</option>
                <option value="EE">Electrical (EE)</option>
                <option value="CE">Civil (CE)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Semester *</label>
              <select required className="input-field cursor-pointer" disabled={isUploading}>
                <option value="">Select Semester</option>
                {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tags</label>
              <input type="text" className="input-field" placeholder="e.g. arrays, linked lists, trees (comma separated)" disabled={isUploading} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Description</label>
              <textarea rows="3" className="input-field resize-none" placeholder="Briefly describe what these notes cover..." disabled={isUploading}></textarea>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-8 flex items-start gap-3">
            <Info className="text-blue-500 mt-0.5 flex-shrink-0" size={20} />
            <p className="text-sm text-blue-800 dark:text-blue-300">
              By uploading, you confirm that you own the rights to this material and it does not violate any college policies. NoteNest uses an AI to briefly scan uploads to extract metadata.
            </p>
          </div>

          {isUploading && (
            <div className="mb-8">
              <div className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                <span>Uploading files...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div className="bg-success h-2.5 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-4">
            <button type="button" className="btn-secondary" disabled={isUploading}>Cancel</button>
            <button type="submit" className="btn-primary min-w-[150px] flex justify-center items-center gap-2" disabled={isUploading || files.length === 0}>
              {isUploading ? 'Uploading...' : <><UploadIcon size={18} /> Publish Notes</>}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  )
}
