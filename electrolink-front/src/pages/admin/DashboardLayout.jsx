import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  Home, 
  LogOut, 
  ChevronRight,
  Zap 
} from 'lucide-react';

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { 
      path: '/admin/dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard, 
      color: 'text-cyan-400', 
      bg: 'bg-cyan-500/10',
      activeBg: 'bg-gradient-to-r from-cyan-500/20 to-transparent',
      border: 'border-cyan-500/30'
    },
    { 
      path: '/admin/products', 
      label: 'Produits', 
      icon: Package, 
      color: 'text-violet-400', 
      bg: 'bg-violet-500/10',
      activeBg: 'bg-gradient-to-r from-violet-500/20 to-transparent',
      border: 'border-violet-500/30'
    },
    { 
      path: '/admin/categories', 
      label: 'Catégories', 
      icon: FolderTree, 
      color: 'text-pink-400', 
      bg: 'bg-pink-500/10',
      activeBg: 'bg-gradient-to-r from-pink-500/20 to-transparent',
      border: 'border-pink-500/30'
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-[#050B14] selection:bg-cyan-400/30 selection:text-cyan-100">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0A1120] border-r border-[#1A2A45] flex flex-col fixed h-full z-50 shadow-2xl">
        {/* Logo */}
        <div className="p-6 border-b border-[#1A2A45] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A2A45] to-[#0A1120] flex items-center justify-center shadow-lg shadow-cyan-500/10 border border-cyan-400/30">
            <Zap className="w-5 h-5 text-cyan-400" />
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Electro<span className="text-cyan-400">Link</span>
          </h2>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 mt-2 overflow-y-auto">
          <p className="px-3 text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-2">Menu</p>
          
          {menuItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`group flex items-center justify-between px-3 py-3 rounded-xl font-bold text-sm transition-all duration-300 border ${
                  isActive 
                    ? `${item.activeBg} ${item.border} ${item.color} shadow-lg` 
                    : 'border-transparent text-gray-400 hover:bg-[#11182B] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isActive ? item.bg : 'bg-[#11182B] group-hover:bg-[#1A2A45]'
                  }`}>
                    <item.icon className={`w-4 h-4 ${isActive ? item.color : 'text-gray-400 group-hover:text-white'}`} />
                  </div>
                  <span className={isActive ? item.color : ''}>{item.label}</span>
                </div>
                {isActive && <ChevronRight className={`w-4 h-4 ${item.color}`} />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-[#1A2A45] space-y-1">
          <Link to="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-gray-400 hover:bg-[#11182B] hover:text-cyan-400 transition-all">
            <div className="w-8 h-8 rounded-lg bg-[#11182B] flex items-center justify-center">
              <Home className="w-4 h-4" />
            </div>
            Voir le site
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm text-red-400 hover:bg-red-500/10 transition-all">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
              <LogOut className="w-4 h-4" />
            </div>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* CONTENU L'IMIN */}
      <div className="flex-1 ml-64 flex flex-col">
        
        {/* TOPBAR */}
        <header className="h-20 bg-[#0A1120]/80 backdrop-blur-md border-b border-[#1A2A45] flex items-center justify-between px-8 sticky top-0 z-40">
          
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Administration</p>
            <h1 className="text-lg font-extrabold text-white">Espace de gestion</h1>
          </div>
          
          <div className="flex items-center gap-3 bg-[#11182B] border border-[#1A2A45] px-4 py-2 rounded-full shadow-lg">
            <img 
              src="https://ui-avatars.com/api/?name=Admin&background=00E5FF&color=000&bold=true" 
              alt="Admin" 
              className="w-8 h-8 rounded-full border-2 border-cyan-400/50" 
            />
            <div className="hidden md:block pr-2">
              <p className="text-white font-bold text-sm">Admin User</p>
              <p className="text-cyan-400 font-bold text-[10px]">Super Admin</p>
            </div>
          </div>
        </header>

        {/* L'PAGE (Outlet) */}
        <main className="p-8 flex-grow">
          <Outlet />
        </main>
      </div>
    </div>
  );
}