import React, { useState, useEffect } from 'react';

function App() {
  // 1. State untuk Form Data (Kriteria #1-9)
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    age: '',
    ticketType: '',
    websiteUrl: '',
    customField: '', // Tema: Pengalaman Bisnis
    agreeToTerms: false
  });

  // State untuk Error & Status
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 2. Fungsi Validasi Password (Kriteria #4)
  const validatePassword = (pass) => {
    const hasNumber = /\d/.test(pass);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    return pass.length >= 8 && hasNumber && hasSymbol;
  };

  // 3. Logika Validasi (Kriteria: Pesan error tampil dinamis di bawah setiap input)
  const validate = () => {
    let newErrors = {};

    if (!formData.fullName) newErrors.fullName = "Nama lengkap wajib diisi";
    
    if (!formData.username) {
      newErrors.username = "Username wajib diisi";
    } else if (formData.username.length < 6 || formData.username.length > 20) {
      newErrors.username = "Username harus 6-20 karakter";
    }

    if (!formData.email) {
      newErrors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.password) {
      newErrors.password = "Password wajib diisi";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password harus 8+ karakter, mengandung angka & simbol";
    }

    if (!formData.age) {
      newErrors.age = "Umur wajib diisi";
    } else if (formData.age < 18 || formData.age > 100) {
      newErrors.age = "Peserta harus berusia antara 18-100 tahun";
    }

    if (!formData.ticketType) newErrors.ticketType = "Anda harus memilih tipe tiket";

    if (formData.websiteUrl && !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(formData.websiteUrl)) {
      newErrors.websiteUrl = "Format URL tidak valid";
    }

    if (!formData.customField) newErrors.customField = "Field pengalaman bisnis wajib diisi";
    
    if (!formData.agreeToTerms) newErrors.agreeToTerms = "Anda harus menyetujui syarat dan ketentuan";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error saat user mulai mengetik kembali
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  // 4. Handle Submit (Kriteria #10 & #14)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Output data ke console dalam format JSON (Kriteria #14)
      console.log("Registrasi Berhasil (Data JSON):", JSON.stringify(formData, null, 2));
      setIsSubmitted(true);
    }
  };

  // 5. Auto-Hide Success Message (Kriteria #12)
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 flex items-center justify-center p-4 sm:p-8">
      
      {/* Background Glow */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mx-auto mb-4">
              <span className="text-white font-bold text-2xl">D</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Formulir Pendaftaran</h2>
            <p className="text-slate-400 text-sm sm:text-base">Lengkapi 9 field di bawah sesuai kriteria tugas.</p>
          </div>

          {/* Pesan Sukses Dinamis (Kriteria #11 & #12) */}
          {isSubmitted && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="bg-emerald-500/20 p-1.5 rounded-full">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div className="text-sm">
                <span className="font-bold">Registrasi Berhasil!</span> Selamat {formData.fullName}, Anda terdaftar.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* 1. Nama Lengkap */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Nama Lengkap</label>
                <input
                  type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.fullName ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                  placeholder="Nama Lengkap"
                />
                {errors.fullName && <p className="text-red-500 text-[10px] font-medium italic">{errors.fullName}</p>}
              </div>

              {/* 2. Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Username</label>
                <input
                  type="text" name="username" value={formData.username} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.username ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                  placeholder="Min 6 karakter"
                />
                {errors.username && <p className="text-red-500 text-[10px] font-medium italic">{errors.username}</p>}
              </div>

              {/* 3. Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email</label>
                <input
                  type="email" name="email" value={formData.email} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                  placeholder="email@example.com"
                />
                {errors.email && <p className="text-red-500 text-[10px] font-medium italic">{errors.email}</p>}
              </div>

              {/* 4. Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Password</label>
                <input
                  type="password" name="password" value={formData.password} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.password ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                  placeholder="8+ karakter, angka, simbol"
                />
                {errors.password && <p className="text-red-500 text-[10px] font-medium italic">{errors.password}</p>}
              </div>

              {/* 5. Umur */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Umur</label>
                <input
                  type="number" name="age" value={formData.age} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.age ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                  placeholder="18 - 100"
                />
                {errors.age && <p className="text-red-500 text-[10px] font-medium italic">{errors.age}</p>}
              </div>

              {/* 6. Tipe Tiket */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Tipe Tiket</label>
                <select
                  name="ticketType" value={formData.ticketType} onChange={handleChange}
                  className={`w-full bg-slate-950 border ${errors.ticketType ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                >
                  <option value="">Pilih Tiket</option>
                  <option value="regular">Regular Pass</option>
                  <option value="vip">VIP Pass</option>
                </select>
                {errors.ticketType && <p className="text-red-500 text-[10px] font-medium italic">{errors.ticketType}</p>}
              </div>
            </div>

            {/* 7. Website URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Situs Web / Portofolio (Opsional)</label>
              <input
                type="text" name="websiteUrl" value={formData.websiteUrl} onChange={handleChange}
                className={`w-full bg-slate-950 border ${errors.websiteUrl ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm`}
                placeholder="https://example.com"
              />
              {errors.websiteUrl && <p className="text-red-500 text-[10px] font-medium italic">{errors.websiteUrl}</p>}
            </div>

            {/* 8. Field Unik (Custom) */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pengalaman Bisnis</label>
              <textarea
                name="customField" value={formData.customField} onChange={handleChange} rows="2"
                className={`w-full bg-slate-950 border ${errors.customField ? 'border-red-500' : 'border-slate-800'} rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all text-sm`}
                placeholder="Ceritakan singkat pengalaman Anda..."
              ></textarea>
              {errors.customField && <p className="text-red-500 text-[10px] font-medium italic">{errors.customField}</p>}
            </div>

            {/* 9. Syarat & Ketentuan */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox" name="agreeToTerms" id="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange}
                  className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <label htmlFor="agreeToTerms" className="text-xs text-slate-400 cursor-pointer">Saya setuju dengan syarat & ketentuan.</label>
              </div>
              {errors.agreeToTerms && <p className="text-red-500 text-[10px] font-medium italic">{errors.agreeToTerms}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg hover:shadow-indigo-600/40 cursor-pointer"
            >
              Kirim Pendaftaran
            </button>
          </form>
        </div>
        
        <p className="text-center mt-6 text-slate-600 text-[10px] uppercase tracking-widest">
          DigiLearn Platform &bull; Submission Task
        </p>
      </div>

    </div>
  );
}

export default App;

