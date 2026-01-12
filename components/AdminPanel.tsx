
import React, { useState, useEffect } from 'react';
import { Grade, MathTopic, AdminWorksheet } from '../types';
import { GRADE_TOPICS } from '../constants';
import { Upload, Trash2, FileText, CheckCircle2, AlertCircle, ArrowLeft, Loader2, Key, Save, Image as ImageIcon } from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack, onLogout }) => {
  const [worksheets, setWorksheets] = useState<AdminWorksheet[]>([]);
  const [selectedGrade, setSelectedGrade] = useState<Grade>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GRADE_TOPICS[1][0].id);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Password Change State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMessage, setPwMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('mathmagic_uploaded_worksheets');
    if (saved) {
      try {
        setWorksheets(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse worksheets", e);
        setWorksheets([]);
      }
    }
  }, []);

  useEffect(() => {
    setSelectedTopicId(GRADE_TOPICS[selectedGrade][0].id);
  }, [selectedGrade]);

  const saveWorksheets = (updated: AdminWorksheet[]) => {
    localStorage.setItem('mathmagic_uploaded_worksheets', JSON.stringify(updated));
    setWorksheets(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setMessage({ type: 'error', text: 'Please select a PDF file.' });
        return;
      }
      if (selectedFile.size > 2 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'File too large (max 2MB).' });
        return;
      }
      setFile(selectedFile);
      setMessage(null);
    }
  };

  const handlePreviewFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (!selectedFile.type.startsWith('image/')) {
        setMessage({ type: 'error', text: 'Please select an image file for the preview.' });
        return;
      }
      setPreviewFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewDataUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setMessage(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;

    setIsUploading(true);
    setMessage(null);
    try {
      const pdfReader = new FileReader();
      pdfReader.onloadend = () => {
        const newWorksheet: AdminWorksheet = {
          id: Math.random().toString(36).substr(2, 9),
          grade: selectedGrade,
          topicId: selectedTopicId,
          title: title,
          fileName: file.name,
          dataUrl: pdfReader.result as string,
          previewUrl: previewDataUrl || undefined,
          size: (file.size / 1024).toFixed(1) + ' KB',
          uploadedAt: new Date().toLocaleDateString()
        };

        const updated = [newWorksheet, ...worksheets];
        saveWorksheets(updated);
        setTitle('');
        setFile(null);
        setPreviewFile(null);
        setPreviewDataUrl(null);
        setIsUploading(false);
        setMessage({ type: 'success', text: 'Worksheet uploaded and published!' });
        
        setTimeout(() => setMessage(null), 3000);
      };
      pdfReader.readAsDataURL(file);
    } catch (err) {
      setIsUploading(false);
      setMessage({ type: 'error', text: 'Upload failed.' });
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to permanently delete this assignment?')) {
      const updatedWorksheets = worksheets.filter(w => w.id !== id);
      saveWorksheets(updatedWorksheets);
      
      setMessage({ type: 'success', text: 'Assignment removed from published content.' });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwMessage(null);

    if (newPassword.length < 4) {
      setPwMessage({ type: 'error', text: 'Password must be at least 4 characters.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    localStorage.setItem('mathmagic_admin_pw', newPassword);
    setPwMessage({ type: 'success', text: 'Password updated successfully!' });
    setNewPassword('');
    setConfirmPassword('');
    
    setTimeout(() => setPwMessage(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-12">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Site
          </button>
          <h1 className="text-4xl font-black text-slate-800">Admin Control Panel</h1>
          <p className="text-slate-500">Manage uploaded PDF resources and security settings.</p>
        </div>
        <button 
          onClick={onLogout}
          className="bg-rose-50 text-rose-600 px-6 py-2 rounded-xl font-bold hover:bg-rose-100 transition-colors border border-rose-100"
        >
          Logout Admin
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upload & Settings */}
        <div className="lg:col-span-4 space-y-8">
          {/* Upload Form */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-600" />
              Upload New PDF
            </h2>

            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target Grade</label>
                <select 
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(Number(e.target.value) as Grade)}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 focus:border-blue-500 outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map(g => <option key={g} value={g}>Grade {g}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Topic</label>
                <select 
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 focus:border-blue-500 outline-none"
                >
                  {GRADE_TOPICS[selectedGrade].map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Display Title</label>
                <input 
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Simple Addition Set"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 focus:border-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">PDF File</label>
                <div className="relative group">
                  <input type="file" accept=".pdf" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" required />
                  <div className={`w-full border-2 border-dashed rounded-xl p-4 text-center ${file ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-sm text-slate-500 truncate block">{file ? file.name : 'Choose PDF file'}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Preview Image (Optional)</label>
                <div className="relative group mb-2">
                  <input type="file" accept="image/*" onChange={handlePreviewFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  <div className={`w-full border-2 border-dashed rounded-xl p-4 text-center ${previewFile ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-sm text-slate-500 truncate block">{previewFile ? previewFile.name : 'Choose Image file'}</span>
                  </div>
                </div>
                {previewDataUrl && (
                  <div className="mt-2 relative w-full h-32 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                    <img src={previewDataUrl} alt="Preview" className="w-full h-full object-contain" />
                    <button 
                      type="button"
                      onClick={() => { setPreviewFile(null); setPreviewDataUrl(null); }}
                      className="absolute top-1 right-1 bg-white/80 p-1 rounded-full shadow-sm hover:bg-white transition-colors"
                    >
                      <Trash2 className="w-3 h-3 text-rose-500" />
                    </button>
                  </div>
                )}
              </div>

              {message && (
                <div className={`p-3 rounded-lg flex items-center gap-2 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-rose-50 text-rose-700'}`}>
                  {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  {message.text}
                </div>
              )}

              <button 
                type="submit"
                disabled={isUploading || !file || !title}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white font-black py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
                Publish Worksheet
              </button>
            </form>
          </div>

          {/* Security Settings */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Key className="w-5 h-5 text-amber-500" />
              Security Settings
            </h2>
            <form onSubmit={handlePasswordChange} className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">New Password</label>
                  <input 
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 outline-none focus:border-amber-500 transition-all"
                    placeholder="Min 4 characters"
                  />
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Confirm Password</label>
                  <input 
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-2.5 outline-none focus:border-amber-500 transition-all"
                  />
               </div>
               {pwMessage && (
                  <div className={`p-3 rounded-lg flex items-center gap-2 text-xs font-medium ${pwMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-rose-50 text-rose-700'}`}>
                    {pwMessage.text}
                  </div>
               )}
               <button 
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2"
               >
                 <Save className="w-4 h-4" />
                 Update Password
               </button>
            </form>
          </div>
        </div>

        {/* Right Column: List */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[600px] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Published Content</h2>
              <span className="bg-white text-slate-500 border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                {worksheets.length} Active PDFs
              </span>
            </div>

            {message && message.text.includes('removed') && (
              <div className="p-4 bg-green-50 border-b border-green-100 text-green-700 text-sm font-bold flex items-center gap-2 animate-in slide-in-from-top-2 duration-300">
                <CheckCircle2 className="w-4 h-4" />
                {message.text}
              </div>
            )}

            {worksheets.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-32">
                <FileText className="w-16 h-16 text-slate-200 mb-4" />
                <p className="text-slate-400 font-medium">No worksheets published yet.</p>
                <p className="text-slate-300 text-sm mt-1">Upload your first PDF to get started.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {worksheets.map((w) => (
                  <div key={w.id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center group-hover:bg-rose-100 transition-colors flex-shrink-0">
                        {w.previewUrl ? (
                          <img src={w.previewUrl} alt="" className="w-full h-full object-cover rounded-xl" />
                        ) : (
                          <FileText className="w-6 h-6" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-800 truncate">{w.title}</h4>
                        <div className="flex items-center gap-4 text-xs font-bold mt-1">
                          <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded">GRADE {w.grade}</span>
                          <span className="text-slate-400 uppercase tracking-wider truncate">
                            {GRADE_TOPICS[w.grade]?.find(t => t.id === w.topicId)?.name || 'Unknown Topic'}
                          </span>
                          <span className="text-slate-300 hidden sm:inline">|</span>
                          <span className="text-slate-400 font-medium hidden sm:inline">{w.uploadedAt}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(w.id)}
                      className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all flex-shrink-0"
                      title="Delete assignment"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
