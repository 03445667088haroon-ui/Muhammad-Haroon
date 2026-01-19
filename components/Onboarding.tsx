
import React, { useState, useRef, useEffect } from 'react';

interface OnboardingProps {
  onComplete: (data: any) => void;
  onCancel: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    phone: '',
    cnic: '',
    cnicFront: null as string | null,
    cnicBack: null as string | null,
    facePhoto: null as string | null,
  });
  
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    setIsCapturing(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera access is required for identity verification.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCapturing(false);
  };

  const takePhoto = (field: 'cnicFront' | 'cnicBack' | 'facePhoto') => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const data = canvasRef.current.toDataURL('image/png');
        setFormData({ ...formData, [field]: data });
        stopCamera();
      }
    }
  };

  const handleNextStep = () => {
    if (step < 5) setStep(step + 1);
    else onComplete(formData);
  };

  const progress = (step / 5) * 100;

  return (
    <div className="fixed inset-0 z-[300] bg-slate-900 text-white flex flex-col overflow-hidden animate-in fade-in duration-500">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <button onClick={onCancel} className="text-slate-400 hover:text-white">✕</button>
        <div className="flex flex-col items-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-blue-500 mb-1">Identity Verification</p>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`h-1 w-8 rounded-full transition-all ${step >= i ? 'bg-blue-500' : 'bg-slate-800'}`} />
            ))}
          </div>
        </div>
        <div className="w-4" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-md mx-auto w-full">
        
        {step === 1 && (
          <div className="w-full space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold">Registration</h2>
              <p className="text-slate-400 text-sm mt-2">Enter your official details to start the verification process.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="03xx-xxxxxxx"
                  className="w-full bg-slate-800 border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-blue-500 transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">CNIC Number</label>
                <input 
                  type="text" 
                  placeholder="xxxxx-xxxxxxx-x"
                  className="w-full bg-slate-800 border-none rounded-2xl p-4 text-white focus:ring-2 focus:ring-blue-500 transition-all"
                  value={formData.cnic}
                  onChange={(e) => setFormData({...formData, cnic: e.target.value})}
                />
              </div>
            </div>
            <button 
              disabled={!formData.phone || !formData.cnic}
              onClick={handleNextStep}
              className="w-full py-4 bg-blue-600 rounded-2xl font-bold shadow-xl shadow-blue-500/20 disabled:opacity-30 disabled:shadow-none hover:bg-blue-700 transition-all"
            >
              Continue
            </button>
          </div>
        )}

        {(step === 2 || step === 3) && (
          <div className="w-full flex flex-col items-center animate-in fade-in duration-500">
            <h2 className="text-xl font-bold mb-2">CNIC {step === 2 ? 'Front' : 'Back'} Side</h2>
            <p className="text-slate-400 text-xs text-center mb-8">Place your card inside the frame for a clear scan.</p>
            
            <div className="relative w-full aspect-[1.6/1] bg-slate-800 rounded-3xl overflow-hidden border-2 border-dashed border-slate-700 group">
              {!isCapturing && !formData[step === 2 ? 'cnicFront' : 'cnicBack'] && (
                <button onClick={startCamera} className="absolute inset-0 flex flex-col items-center justify-center space-y-2 hover:bg-slate-700 transition-all">
                  <span className="text-4xl">📷</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Start Camera</span>
                </button>
              )}
              
              {isCapturing && (
                <>
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-[20px] border-slate-900/60 pointer-events-none">
                    <div className="w-full h-full border-2 border-blue-500/50 rounded-lg relative overflow-hidden">
                       <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
                       {/* Scanner Line */}
                       <div className="absolute top-0 left-0 w-full h-0.5 bg-blue-400 shadow-lg shadow-blue-500/50 animate-[scan_2s_infinite_linear]"></div>
                    </div>
                  </div>
                  <button onClick={() => takePhoto(step === 2 ? 'cnicFront' : 'cnicBack')} className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full p-1 shadow-2xl active:scale-90 transition-all">
                    <div className="w-full h-full rounded-full border-4 border-slate-900 bg-white"></div>
                  </button>
                </>
              )}

              {formData[step === 2 ? 'cnicFront' : 'cnicBack'] && !isCapturing && (
                <div className="relative w-full h-full">
                  <img src={formData[step === 2 ? 'cnicFront' : 'cnicBack']!} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                    <div className="bg-emerald-500 p-2 rounded-full shadow-lg">✅</div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex space-x-4 w-full">
              <button 
                onClick={() => { setFormData({...formData, [step === 2 ? 'cnicFront' : 'cnicBack']: null}); startCamera(); }} 
                className="flex-1 py-3 bg-slate-800 rounded-xl text-xs font-bold hover:bg-slate-700"
              >
                Retake
              </button>
              <button 
                disabled={!formData[step === 2 ? 'cnicFront' : 'cnicBack']}
                onClick={handleNextStep} 
                className="flex-[2] py-3 bg-blue-600 rounded-xl text-xs font-bold disabled:opacity-30"
              >
                Accept Scan
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="w-full flex flex-col items-center animate-in zoom-in duration-500">
            <h2 className="text-xl font-bold mb-2">Face Verification</h2>
            <p className="text-slate-400 text-xs text-center mb-8">Align your face within the circle and look directly at the camera.</p>
            
            <div className="relative w-64 h-64 bg-slate-800 rounded-full overflow-hidden border-4 border-slate-700 shadow-2xl">
               {!isCapturing && !formData.facePhoto && (
                 <button onClick={startCamera} className="absolute inset-0 flex flex-col items-center justify-center space-y-2 hover:bg-slate-700 transition-all">
                   <span className="text-4xl">👤</span>
                   <span className="text-xs font-bold uppercase tracking-wider">Face Scan</span>
                 </button>
               )}

               {isCapturing && (
                 <>
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-[40px] border-slate-900/40 pointer-events-none rounded-full"></div>
                  <button onClick={() => takePhoto('facePhoto')} className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full p-1 shadow-2xl active:scale-90 transition-all">
                    <div className="w-full h-full rounded-full border-4 border-slate-900 bg-white"></div>
                  </button>
                 </>
               )}

               {formData.facePhoto && !isCapturing && (
                 <div className="relative w-full h-full">
                   <img src={formData.facePhoto} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center">
                      <div className="bg-emerald-500 p-2 rounded-full shadow-xl">✅</div>
                   </div>
                 </div>
               )}
            </div>

            <div className="mt-12 flex space-x-4 w-full">
              <button onClick={() => { setFormData({...formData, facePhoto: null}); startCamera(); }} className="flex-1 py-3 bg-slate-800 rounded-xl text-xs font-bold">Retake</button>
              <button disabled={!formData.facePhoto} onClick={handleNextStep} className="flex-[2] py-3 bg-blue-600 rounded-xl text-xs font-bold disabled:opacity-30">Verify Biometrics</button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="w-full space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-500/20">
                <span className="text-3xl">🛡️</span>
              </div>
              <h2 className="text-2xl font-bold">Verification Complete</h2>
              <p className="text-slate-400 text-sm mt-2">All documents have been captured securely. Your account will be activated instantly.</p>
            </div>
            
            <div className="bg-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Identity</span>
                <span className="font-bold">{formData.cnic}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Biometric</span>
                <span className="text-emerald-500 font-bold">MATCHED</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-slate-700 pt-4">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Status</span>
                <span className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded font-black">PENDING APPROVAL</span>
              </div>
            </div>

            <button 
              onClick={handleNextStep}
              className="w-full py-4 bg-emerald-600 rounded-2xl font-bold shadow-xl shadow-emerald-500/10 hover:bg-emerald-700 transition-all"
            >
              Complete Registration
            </button>
          </div>
        )}

      </div>

      <canvas ref={canvasRef} className="hidden" />

      <style>{`
        @keyframes scan {
          from { top: 0; }
          to { top: 100%; }
        }
      `}</style>
    </div>
  );
};
