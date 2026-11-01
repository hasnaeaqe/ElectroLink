import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; // ✅ Zid had l'import
import { 
  Zap, Mail, Lock, Eye, EyeOff, 
  ArrowRight, Activity, ArrowLeft, ShieldCheck
} from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('hasnae@electrolink.com'); // ✅ 7etit l'email dial l'admin
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(''); // ✅ State l l'erreur
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(''); // Khwi l'erreur 9bel

    try {
      // ✅ Kan3ayto l l'Backend
      const response = await axios.post('http://localhost:9090/api/auth/login', {
        email: email,
        password: password
      });

      // ✅ Kan7fedo l'token w l'role
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminRole', response.data.role);
      
      // ✅ Kanmchiw l Dashboard
      navigate('/admin/dashboard');
    } catch (err) {
      // ❌ Ila l'email wla l'password ghalat
      setError('Email ou mot de passe incorrect !');
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050B14] flex items-center justify-center overflow-hidden font-sans">
      
      {/* L'ARRIÈRE-PLAN COLORFUL B ADWA2 (Glow/Neon Spheres) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1120] via-[#050B14] to-[#1A153A]"></div>
        
        {/* Cercles Neon (Adwa2) */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#2563eb]/20 rounded-full blur-[128px] pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#571bc1]/20 rounded-full blur-[128px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00daf3]/5 rounded-full blur-[150px] pointer-events-none"></div>

        {/* Grille (Chi 7aja claire) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1c1f2b_1px,transparent_1px),linear-gradient(to_bottom,#1c1f2b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

        {/* L'Image f l'arrière-plan b opacity khafifa bach tban l'vibe dial l'tech */}
        <img 
          alt="ElectroLink Hardware" 
          className="w-full h-full object-cover object-center opacity-10 mix-blend-luminosity" 
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=2043&auto=format&fit=crop" 
        />
      </div>

      {/* Lien dial Rjou3 l l'site */}
      <Link to="/" className="absolute top-8 left-8 z-50 flex items-center gap-2 text-gray-400 hover:text-white transition text-sm font-medium">
        <ArrowLeft className="w-4 h-4" /> Retour au site
      </Link>

      {/* L'FORMULAIRE */}
      <div className="relative z-10 w-full max-w-2xl px-6 py-12">
        
        <div className="relative rounded-3xl bg-[#0A1120]/80 backdrop-blur-2xl p-10 sm:p-16 shadow-[0_0_80px_rgba(37,99,235,0.15)] border border-white/10">
          
          {/* Khat dial l'couleur f l'fo9 */}
          <div className="absolute top-0 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-[#00daf3] to-transparent"></div>

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-12">
            <div className="relative mb-6 group cursor-pointer">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1A2A45] to-[#0A1120] flex items-center justify-center shadow-2xl shadow-[#00daf3]/20 border border-[#00daf3]/30 transform transition-transform group-hover:rotate-6">
                <Zap className="w-10 h-10 text-[#00daf3]" />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-[#00daf3]/20 blur-xl -z-10"></div>
            </div>
            
            <h2 className="text-3xl text-white tracking-tight font-extrabold font-space">
              Welcome Back, Admin
            </h2>
            <p className="text-lg text-gray-400 mt-3 max-w-md font-medium">
              Authenticate your identity to orchestrate inventory and console controls.
            </p>
          </div>

          {/* ✅ L'Erreur (Ila l'login ghalat) */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center font-semibold">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-6" onSubmit={handleLogin}>
            
            {/* Email Field */}
            <div className="space-y-3">
              <label className="text-sm uppercase tracking-wider text-gray-300 flex items-center gap-2 font-bold font-mono" htmlFor="adminEmail">
                <Mail className="w-4 h-4 text-[#b4c5ff]" /> Admin Identifier
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#00daf3] transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-5 py-4 bg-[#050B14] text-white placeholder:text-gray-600 text-lg font-medium rounded-xl transition-all duration-300 outline-none border border-white/10 focus:border-[#00daf3]/60 focus:shadow-[0_0_0_3px_rgba(0,218,243,0.2),0_0_25px_rgba(37,99,235,0.3)]" 
                  placeholder="hasnae@electrolink.com" 
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-3">
              <label className="text-sm uppercase tracking-wider text-gray-300 flex items-center gap-2 font-bold font-mono" htmlFor="adminPass">
                <Lock className="w-4 h-4 text-[#d0bcff]" /> Security Passkey
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-5 flex items-center pointer-events-none text-gray-500 group-focus-within:text-[#00daf3] transition-colors">
                  <Lock className="w-6 h-6" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-14 py-4 bg-[#050B14] text-white placeholder:text-gray-600 text-lg font-medium rounded-xl transition-all duration-300 outline-none border border-white/10 focus:border-[#00daf3]/60 focus:shadow-[0_0_0_3px_rgba(0,218,243,0.2),0_0_25px_rgba(37,99,235,0.3)]" 
                  placeholder="••••••••••••••••" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 text-gray-500 hover:text-white transition-colors flex items-center p-1 rounded-lg"
                >
                  {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#2563eb] to-[#571bc1] hover:from-[#1d4ed8] hover:to-[#4c1d95] text-white font-bold py-4 rounded-xl transition-all mt-8 shadow-[0_0_20px_rgba(37,99,235,0.4)] disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <span>Verifying...</span>
                  <Activity className="w-5 h-5 animate-spin" />
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Security Badge */}
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-gray-500 font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>Authorized access only • 256-bit AES</span>
          </div>

        </div>
      </div>
    </div>
  );
}