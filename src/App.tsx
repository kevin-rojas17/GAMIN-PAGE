import { Gamepad2, Zap, Cpu, Tv, Star } from 'lucide-react';

function App() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Rendimiento Ultra Rápido',
      description: 'Procesador de última generación para juegos en 4K a 120fps'
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Tecnología Avanzada',
      description: 'Ray tracing en tiempo real y carga ultrarrápida con SSD'
    },
    {
      icon: <Tv className="w-8 h-8" />,
      title: 'Gráficos Impresionantes',
      description: 'Resolución 8K y HDR para la mejor experiencia visual'
    }
  ];

  const games = [
    { title: 'Aventura Épica', genre: 'RPG', rating: 5 },
    { title: 'Carrera Extrema', genre: 'Racing', rating: 5 },
    { title: 'Combate Total', genre: 'Action', rating: 4 },
    { title: 'Mundo Abierto', genre: 'Adventure', rating: 5 },
    { title: 'Deporte Pro', genre: 'Sports', rating: 4 },
    { title: 'Estrategia Elite', genre: 'Strategy', rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20"></div>
        <nav className="relative container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Gamepad2 className="w-8 h-8 text-cyan-400" />
            <span className="text-2xl font-bold text-white">GameMax Pro</span>
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            Pre-Ordenar
          </button>
        </nav>

        <div className="relative container mx-auto px-6 py-20 text-center">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            La Nueva Era del
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Gaming
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Experimenta el poder de la próxima generación con GameMax Pro.
            Gráficos revolucionarios, velocidad increíble y una biblioteca de juegos épica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50">
              Comprar Ahora
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 border-2 border-slate-600">
              Ver Especificaciones
            </button>
          </div>
        </div>

        {/* Console Image Placeholder */}
        <div className="relative container mx-auto px-6 pb-20">
          <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl p-12 shadow-2xl border border-slate-600 transform hover:scale-[1.02] transition-transform duration-500">
            <div className="aspect-video bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center">
              <Gamepad2 className="w-32 h-32 text-cyan-400/30" />
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Características Revolucionarias
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="text-cyan-400 mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
            Juegos Increíbles
          </h2>
          <p className="text-center text-slate-400 mb-16 text-lg">
            Accede a miles de títulos exclusivos y multiplataforma
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-4 flex items-center justify-center">
                  <Gamepad2 className="w-16 h-16 text-cyan-400/20" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-cyan-400 text-sm font-semibold">{game.genre}</span>
                  <div className="flex items-center space-x-1">
                    {[...Array(game.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para el Siguiente Nivel?
          </h2>
          <p className="text-xl text-cyan-50 mb-10 max-w-2xl mx-auto">
            Pre-ordena ahora y recibe acceso exclusivo a juegos de lanzamiento y contenido premium
          </p>
          <button className="bg-white hover:bg-slate-100 text-blue-600 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl">
            Pre-Ordenar GameMax Pro
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Gamepad2 className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-bold text-white">GameMax Pro</span>
            </div>
            <div className="text-slate-400 text-sm">
              © 2025 GameMax Pro. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
