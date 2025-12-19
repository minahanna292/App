import React from 'react';
import { DailyDeal } from '../types';

const deals: DailyDeal[] = [
  {
    day: 'TUESDAY',
    date: 'JAN 15',
    title: 'BOGO KICKOFF',
    description: 'Buy one entrée, get one FREE with the purchase of a drink. Bring a friend.',
    theme: 'bg-[#fafafa]',
    textColor: 'text-orange-950',
    icon: '🧡',
    highlight: true,
  },
  {
    day: 'WEDNESDAY',
    date: 'JAN 16',
    title: 'FREE CHIPS + DIP',
    description: 'Unlocked with any entrée purchase.',
    theme: 'bg-[#dce775]', // Lime
    textColor: 'text-lime-950',
    icon: '🥑',
  },
  {
    day: 'THURSDAY',
    date: 'JAN 17',
    title: '$1 KIDS MEALS',
    description: 'The family upgrade. (With adult entrée)',
    theme: 'bg-[#80d8ff]', // Cyan
    textColor: 'text-cyan-950',
    icon: '👶',
  },
  {
    day: 'FRIDAY',
    date: 'JAN 18',
    title: 'LOCAL HERO DAY',
    description: '50% OFF the entrée for Teachers, Nurses, City & First Responders.',
    theme: 'bg-gradient-to-br from-blue-50 to-white border-l-4 border-red-500',
    textColor: 'text-slate-900',
    icon: '🎖️',
    highlight: true,
  },
  {
    day: 'SATURDAY',
    date: 'JAN 19',
    title: 'STUDENT DAY',
    description: '$6 Entrée + Drink. For any student.',
    theme: 'bg-[#651fff]', // Deep Purple
    textColor: 'text-white',
    icon: '🎓',
  },
  {
    day: 'SUNDAY',
    date: 'JAN 20',
    title: 'REWARDS BLOWOUT',
    description: '3× Points. 100 Bonus Pts for newbies.',
    theme: 'bg-[#ffca28]', // Amber
    textColor: 'text-amber-950',
    icon: '👑',
  },
];

const Tape = ({ className, rotate = 'rotate-[-2deg]' }: { className?: string, rotate?: string }) => (
  <div className={`absolute h-8 w-24 bg-white/25 backdrop-blur-[2px] z-40 pointer-events-none mix-blend-hard-light ${rotate} ${className}`}
       style={{ 
         clipPath: 'polygon(5% 5%, 95% 0%, 100% 10%, 98% 90%, 95% 100%, 0% 95%, 2% 10%, 5% 0%)',
         boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
       }} 
  />
);

const Highlighter = ({ className, color = "bg-yellow-300" }: { className?: string, color?: string }) => (
    <div className={`absolute -z-10 h-[1.1em] w-[105%] left-[-2.5%] top-[10%] ${color} mix-blend-multiply opacity-70 transform -skew-x-12 rotate-[-1deg] ${className}`} 
         style={{ borderRadius: '2px' }} />
);

const PushPin = ({ className }: { className?: string }) => (
    <div className={`absolute w-4 h-4 rounded-full bg-red-600 shadow-[2px_2px_5px_rgba(0,0,0,0.5)] z-50 ${className}`}>
        <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white/50 rounded-full blur-[0.5px]"></div>
    </div>
);

const Poster: React.FC = () => {
  return (
    <div className="w-full max-w-[850px] mx-auto bg-[#212121] font-sans relative aspect-[auto] min-h-[1400px] flex flex-col overflow-hidden shadow-2xl selection:bg-orange-500 selection:text-white">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#e65100] via-[#bf360c] to-[#1a0f0a] z-0" />
      <div className="absolute inset-0 opacity-[0.2] mix-blend-overlay z-0 pointer-events-none"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")` }} 
      />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.15),transparent_75%)] pointer-events-none"></div>

      {/* Content Layer */}
      <div className="relative z-10 px-6 py-10 md:px-10 flex flex-col h-full gap-8">
        
        {/* === HEADER === */}
        <header className="relative flex flex-col items-center">
            <div className="bg-white p-6 pb-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] rotate-[-1.5deg] w-full max-w-2xl relative border-t-8 border-orange-600 rounded-sm">
                 <Tape className="-top-4 right-10 rotate-[5deg] w-24 bg-orange-500/20" />
                 
                 <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/1/16/Qdoba_Logo.svg" 
                        alt="QDOBA" 
                        className="h-14 md:h-22 w-auto object-contain"
                    />
                    <div className="text-right">
                        <h1 className="text-[4rem] md:text-[6rem] font-black uppercase text-[#bf360c] leading-[0.8] tracking-tighter drop-shadow-sm" style={{ fontFamily: 'Impact, sans-serif' }}>
                            WINONA
                        </h1>
                        <p className="font-['Permanent_Marker'] text-2xl md:text-3xl text-black/80 mt-2 transform -rotate-1">
                            Appreciation Week
                        </p>
                    </div>
                 </div>

                 <div className="absolute -bottom-8 -right-4 md:-right-10 bg-[#121212] text-white w-32 h-32 rounded-full flex items-center justify-center rotate-12 shadow-2xl border-4 border-white border-dashed ring-8 ring-black/10">
                    <div className="text-center leading-none">
                        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">Jan</span>
                        <div className="flex items-center justify-center gap-1">
                            <span className="text-3xl font-black text-orange-500">15</span>
                            <span className="text-neutral-500 font-black">/</span>
                            <span className="text-3xl font-black text-orange-500">20</span>
                        </div>
                        <span className="block text-[10px] font-black text-white/40 mt-1 uppercase tracking-tighter italic">Flagship Event</span>
                    </div>
                 </div>
            </div>
        </header>

        {/* === DAILY DEALS === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 mt-6">
          {deals.map((deal, index) => {
             const isHero = deal.title.includes('HERO');
             const isKickoff = deal.title.includes('KICKOFF');
             const colClass = (isHero || isKickoff) ? 'lg:col-span-12' : 'lg:col-span-6';
             const rotateClass = index % 2 === 0 ? 'rotate-1' : '-rotate-1';
             
             const highlightText = (text: string) => {
                const terms = ['FREE', '50% OFF', '$1', '$6', '3×'];
                let result: React.ReactNode[] = [text];
                
                terms.forEach(term => {
                    const newResult: React.ReactNode[] = [];
                    result.forEach(part => {
                        if (typeof part === 'string') {
                            const fragments = part.split(term);
                            fragments.forEach((frag, i) => {
                                newResult.push(frag);
                                if (i < fragments.length - 1) {
                                    newResult.push(<span key={`${term}-${i}`} className="relative inline-block px-1 z-10 font-black">{term}<Highlighter color={deal.textColor.includes('white') ? 'bg-orange-500/50' : 'bg-yellow-300'} /></span>);
                                }
                            });
                        } else {
                            newResult.push(part);
                        }
                    });
                    result = newResult;
                });
                return result;
             };

             return (
                <div 
                  key={index} 
                  className={`
                    ${colClass} ${rotateClass}
                    relative p-6 group transition-all hover:scale-[1.03] hover:z-50 hover:shadow-[0_35px_70px_-15px_rgba(0,0,0,0.6)]
                    ${deal.theme}
                    shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)]
                    rounded-sm flex flex-col justify-between
                    border-[0.5px] border-black/10 min-h-[160px]
                  `}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  {(isKickoff || isHero) && <Tape className="-top-3 -left-4 w-36 bg-red-600/10 rotate-[-8deg]" />}
                  
                  <div className="flex justify-between items-start gap-4 relative z-10 h-full">
                      <div className="flex flex-col justify-center h-full">
                          <span className={`inline-block font-['Permanent_Marker'] text-xs px-2 py-1 mb-3 rounded-sm border border-current opacity-70 ${deal.textColor}`}>
                            {deal.day} • {deal.date}
                          </span>
                          <h3 className={`font-black text-3xl md:text-5xl uppercase leading-[0.85] tracking-tight mb-3 ${deal.textColor}`}>
                              {deal.title}
                          </h3>
                          <p className={`font-bold text-base md:text-lg leading-snug opacity-95 ${deal.textColor} max-w-[95%]`}>
                              {highlightText(deal.description)}
                          </p>
                      </div>
                      <span className="text-6xl filter drop-shadow-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">{deal.icon}</span>
                  </div>
                </div>
             );
          })}
        </div>

        {/* === COMMUNITY & MISSION === */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-4 items-stretch">
            
            {/* COMMUNITY NOTE */}
            <div className="md:col-span-5 bg-[#fffde7] p-6 shadow-2xl rotate-[-1.5deg] relative transform origin-top-left border border-yellow-200">
                <PushPin className="-top-3 left-1/2" />
                <h3 className="font-['Permanent_Marker'] text-3xl text-red-600 mb-4 rotate-[-1deg]">
                    Winona Heart ❤️
                </h3>
                <p className="font-sans font-black text-neutral-800 leading-tight text-xl mb-4">
                    Serving those who serve our city.
                </p>
                <div className="pt-4 border-t-2 border-neutral-300 border-dashed">
                    <p className="font-['Permanent_Marker'] text-neutral-600 text-base">
                        Proceeds from <span className="text-black bg-yellow-200 px-1 font-bold">every entree</span> go to the <strong className="text-black">Winona Food Shelf</strong> & local community projects.
                    </p>
                </div>
            </div>

            {/* GOLDEN TICKET DOSSIER */}
            <div className="md:col-span-7 bg-[#1a1a1a] p-1 shadow-2xl rotate-1 relative group rounded-sm border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-br from-[#ffd700] via-[#ff8f00] to-[#ffd700] p-[2px] rounded-sm">
                    <div className="h-full w-full bg-[#121212] relative overflow-hidden p-6 flex flex-col justify-center rounded-sm">
                        
                        <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgba(255,215,0,0.1)_45%,transparent_60%)] animate-[shimmer_5s_infinite] pointer-events-none"></div>

                        <div className="flex flex-row items-center gap-4 mb-4">
                            <div className="bg-gradient-to-br from-yellow-400 to-orange-600 text-black font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-[0.2em]">
                                PRIZE MISSION
                            </div>
                            <div className="h-[1px] bg-white/10 flex-grow"></div>
                        </div>

                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <div className="shrink-0 text-6xl animate-bounce duration-[2000ms]">🎟️</div>
                            <div className="flex-grow">
                                <h4 className="font-black text-3xl uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mb-2 leading-none">
                                    Golden Ticket Hunt
                                </h4>
                                <div className="space-y-4 text-sm md:text-base text-neutral-300">
                                    <p className="flex gap-2 font-bold leading-snug">
                                        <span className="text-yellow-500">1.</span>
                                        <span>Find tickets at <span className="text-white border-b-2 border-yellow-500/50">local businesses & universities</span>.</span>
                                    </p>
                                    <div className="bg-white/5 p-3 rounded-lg border border-yellow-500/20">
                                        <p className="text-xs uppercase font-black text-yellow-500 mb-2 tracking-widest">Grand Prize Potential:</p>
                                        <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs md:text-sm font-bold text-white">
                                            <li>✨ Free QDOBA for a Year</li>
                                            <li>🔥 Free Catering</li>
                                            <li>👕 Exclusive QDOBA Swag</li>
                                            <li>🎁 & More Surprises!</li>
                                        </ul>
                                    </div>
                                    <p className="text-xs text-neutral-400 italic">
                                        *Go thank the <span className="text-white font-bold">Winona PD & Fire Dept</span>—they are hiding tickets for our local heroes!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* === SOCIAL FOOTER === */}
        <div className="mt-6 flex flex-col items-center justify-center">
             <div className="bg-white p-3 pb-6 shadow-2xl rotate-2 transform hover:rotate-0 transition-all duration-500 max-w-sm w-full text-center relative border border-neutral-200">
                <Tape className="-top-4 left-1/2 -translate-x-1/2 w-24 bg-blue-500/10" />
                <div className="bg-neutral-50 aspect-[4/1.5] mb-4 flex items-center justify-center border-y border-neutral-100 overflow-hidden">
                    <p className="text-neutral-200 font-black text-2xl tracking-[0.3em] uppercase italic">SNAPSHOT</p>
                </div>
                <h5 className="font-black text-2xl text-neutral-900 uppercase leading-none mb-2">Tag to Win!</h5>
                <div className="flex flex-col gap-1 items-center">
                    <p className="font-['Permanent_Marker'] text-lg text-blue-600">
                        @Qdobawinona
                    </p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                        Instagram • Facebook
                    </p>
                </div>
             </div>

             <footer className="mt-12 text-center">
                <p className="font-['Permanent_Marker'] text-white/40 text-xl tracking-widest mb-2">
                    WINONA FLAGSHIP • 2024
                </p>
                <div className="w-12 h-1 bg-orange-600 mx-auto rounded-full mb-4"></div>
                <p className="text-[9px] text-white/20 uppercase tracking-[0.5em] font-bold">
                    QDOBA MEXICAN EATS • LOCAL CAMPAIGN V3.1
                </p>
             </footer>
        </div>

      </div>

      <style>{`
        @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default Poster;