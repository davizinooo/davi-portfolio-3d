import { SteelPegboard } from './components/SteelPegboard';

export function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#f5f5f7] text-[#1d1d1f] flex flex-col font-sans select-none selection:bg-[#0071e3] selection:text-white">
      {/* Apple Studio Ambient Lighting / Gradient Highlights */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-blue-100/40 via-purple-100/20 to-transparent blur-3xl rounded-full" />
        <div className="absolute top-1/2 -left-32 w-72 h-72 bg-emerald-100/30 blur-3xl rounded-full" />
        <div className="absolute top-1/2 -right-32 w-72 h-72 bg-indigo-100/30 blur-3xl rounded-full" />
      </div>

      {/* Main Single-Screen Canvas: Centered White Perforated Steel Pegboard */}
      <main className="relative z-10 flex-1 w-full h-full flex items-center justify-center">
        <SteelPegboard />
      </main>
    </div>
  );
}

export default App;
