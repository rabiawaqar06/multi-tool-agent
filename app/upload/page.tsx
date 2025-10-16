'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Loader2, CheckCircle, Sparkles, ArrowLeft } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function UploadPage() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [syllabusData, setSyllabusData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.pdf'],
    },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setPreview(reader.result as string);
      };

      reader.readAsDataURL(file);
    },
  });

  const handleAnalyze = async () => {
    if (!preview) return;

    setIsUploading(true);
    setError(null);

    try {
      console.log('Starting syllabus analysis...');
      const response = await fetch('/api/analyze-syllabus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: preview }),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Analysis failed:', errorData);
        throw new Error(errorData.error || 'Failed to analyze syllabus');
      }

      const data = await response.json();
      console.log('Analysis successful:', data);
      setSyllabusData(data);
    } catch (err) {
      console.error('Error in handleAnalyze:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze syllabus. Please try again.';
      setError(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  const handleProceed = () => {
    if (syllabusData) {
      localStorage.setItem('syllabusData', JSON.stringify(syllabusData));
      router.push('/study-plan');
    }
  };

  return (
    <div className="min-h-screen py-12 relative" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Floating doodles */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="fixed top-20 right-10 text-6xl opacity-20 pointer-events-none"
      >
        📄
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="fixed bottom-20 left-10 text-5xl opacity-20 pointer-events-none"
      >
        🤖
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full hover:scale-105 transition-transform font-handwritten text-lg"
          style={{ color: '#8B6F47', backgroundColor: '#FFD6BA' }}
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Café
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="text-7xl mb-4"
          >
            📚
          </motion.div>
          <h1 className="text-5xl font-bold mb-4 font-handwritten" style={{ color: '#8B6F47' }}>
            Share Your Syllabus
          </h1>
          <p className="text-xl" style={{ color: '#C9A66B' }}>
            Let our AI buddy read it for you ✨
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* Upload Area - Sticky Note Style */}
          {!preview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02, rotate: 0 }}
              className="relative"
              style={{ transform: 'rotate(-1deg)' }}
            >
              <div
                {...getRootProps()}
                className={`p-16 border-4 border-dashed rounded-3xl cursor-pointer transition-all relative overflow-hidden ${
                  isDragActive ? 'scale-105' : ''
                }`}
                style={{
                  backgroundColor: isDragActive ? '#FFE4CC' : '#FFFFFF',
                  borderColor: isDragActive ? '#F4A261' : '#C9A66B50',
                  boxShadow: '0 10px 30px rgba(139, 111, 71, 0.15)'
                }}
              >
                {/* Tape at top */}
                <div 
                  className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-24 h-8 opacity-40"
                  style={{ backgroundColor: '#F4A261', clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)' }}
                />
                
                <input {...getInputProps()} />
                <div className="text-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Upload className="w-20 h-20 mx-auto mb-6" style={{ color: '#C9A66B' }} />
                  </motion.div>
                  <p className="text-3xl font-handwritten font-bold mb-3" style={{ color: '#8B6F47' }}>
                    {isDragActive ? '✨ Drop it here!' : '📄 Drop your syllabus here'}
                  </p>
                  <p className="text-lg" style={{ color: '#C9A66B' }}>
                    or click to browse (PNG, JPG, PDF)
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <span className="text-3xl">📸</span>
                    <span className="text-3xl">📱</span>
                    <span className="text-3xl">📋</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}          {/* Preview */}
          {preview && !syllabusData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-8 rounded-3xl coffee-stain"
              style={{
                backgroundColor: '#FFFFFF',
                border: '3px solid #FFD6BA',
                boxShadow: '0 10px 30px rgba(139, 111, 71, 0.15)'
              }}
            >
              <h2 className="text-3xl font-bold font-handwritten mb-6" style={{ color: '#8B6F47' }}>
                Looking good! 👀
              </h2>
              <img src={preview} alt="Syllabus preview" className="w-full rounded-2xl shadow-lg mb-8" 
                   style={{ border: '4px solid #F4A261' }} />
              <div className="flex gap-4">
                <button
                  onClick={() => setPreview(null)}
                  className="flex-1 px-6 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform"
                  style={{
                    backgroundColor: '#D8A7B1',
                    color: '#4A3F35',
                    border: '3px solid rgba(139, 111, 71, 0.2)'
                  }}
                >
                  🔄 Choose Different File
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={isUploading}
                  className="flex-1 px-6 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: '#A8C69F',
                    color: '#4A3F35',
                    border: '3px solid rgba(139, 111, 71, 0.2)'
                  }}
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="font-handwritten">AI is reading...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span className="font-handwritten">Analyze with AI ✨</span>
                    </>
                  )}
                </button>
              </div>
              {error && (
                <p className="mt-4 text-center font-handwritten text-lg" style={{ color: '#E07A5F' }}>
                  😅 {error}
                </p>
              )}
            </motion.div>
          )}

          {/* Results - Sticky Note Grid */}
          {syllabusData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-3xl"
              style={{
                backgroundColor: '#FFFFFF',
                border: '3px solid #A8C69F',
                boxShadow: '0 10px 30px rgba(139, 111, 71, 0.15)'
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-10 h-10" style={{ color: '#A8C69F' }} />
                </motion.div>
                <h2 className="text-3xl font-bold font-handwritten" style={{ color: '#8B6F47' }}>
                  All done! Your syllabus is ready ✨
                </h2>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl" style={{ backgroundColor: '#FFF8E7', border: '2px solid #C9A66B50' }}>
                  <h3 className="font-bold text-xl mb-2 font-handwritten" style={{ color: '#8B6F47' }}>
                    📚 Course Info
                  </h3>
                  <p className="text-lg" style={{ color: '#4A3F35' }}>
                    <strong>{syllabusData.courseName}</strong> ({syllabusData.courseCode})
                  </p>
                </div>

                {syllabusData.exams && syllabusData.exams.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-xl mb-3 font-handwritten" style={{ color: '#8B6F47' }}>
                      📝 Exams
                    </h3>
                    <div className="space-y-3">
                      {syllabusData.exams.map((exam: any, index: number) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-5 rounded-2xl"
                          style={{
                            backgroundColor: '#FFD6BA',
                            border: '2px solid rgba(139, 111, 71, 0.2)'
                          }}
                        >
                          <p className="font-bold text-lg" style={{ color: '#4A3F35' }}>{exam.name}</p>
                          <p className="text-sm" style={{ color: '#8B6F47' }}>
                            📅 {exam.date} • 💯 {exam.weightage}% • 📍 {exam.location}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {syllabusData.assignments && syllabusData.assignments.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-xl mb-3 font-handwritten" style={{ color: '#8B6F47' }}>
                      ✏️ Assignments
                    </h3>
                    <div className="space-y-3">
                      {syllabusData.assignments.map((assignment: any, index: number) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-5 rounded-2xl"
                          style={{
                            backgroundColor: '#D8A7B1',
                            border: '2px solid rgba(139, 111, 71, 0.2)'
                          }}
                        >
                          <p className="font-bold text-lg" style={{ color: '#4A3F35' }}>{assignment.name}</p>
                          <p className="text-sm" style={{ color: '#8B6F47' }}>
                            ⏰ Due: {assignment.dueDate} • 💯 {assignment.weightage}%
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                onClick={handleProceed}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-8 px-6 py-5 rounded-2xl font-bold text-xl font-handwritten transition-all"
                style={{
                  backgroundColor: '#A8C69F',
                  color: '#4A3F35',
                  border: '3px solid rgba(139, 111, 71, 0.2)',
                  boxShadow: '0 4px 15px rgba(168, 198, 159, 0.3)'
                }}
              >
                Let's Make a Study Plan! ✨ →
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
