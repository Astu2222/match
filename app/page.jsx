"use client";

import React, { useState, useEffect, useRef, createRef } from 'react';
import Draggable from 'react-draggable';

const PlayerCard = ({ p, updatePlayer, nodeRef }) => {
  const [isEditing, setIsEditing] = useState(false);

  // Selector de imagen usando loremflickr para temática fútbol/jugador
  const displayImage = p.name 
    ? `https://loremflickr.com/200/250/football,soccer,player/all?lock=${p.name.length + (p.number || 0)}`
    : null;

  return (
    <Draggable 
      nodeRef={nodeRef}
      position={{ x: p.x, y: p.y }}
      bounds="parent" 
      onDrag={(e, data) => updatePlayer(p.id, 'position', data)}
    >
      <div ref={nodeRef} className="absolute top-1/2 left-1/2 z-30 group">
        <div className="relative -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="absolute -top-2 -right-2 bg-white hover:bg-yellow-500 text-black p-1.5 rounded-full shadow-xl transition-all opacity-0 group-hover:opacity-100 z-50 scale-75 md:scale-100 border border-black/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>

          <div className="w-14 h-16 md:w-16 md:h-20 bg-neutral-800 rounded-xl shadow-2xl flex items-center justify-center border-2 border-yellow-500/30 overflow-hidden cursor-grab active:cursor-grabbing transition-all group-hover:scale-110 group-hover:border-yellow-500 relative">
            {displayImage ? (
              <img src={displayImage} alt="" className="w-full h-full object-cover opacity-80" />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-neutral-800 to-black flex items-center justify-center italic text-neutral-700 font-black text-2xl">?</div>
            )}
            
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
               <span className="font-black text-white text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {p.number || '?'}
               </span>
            </div>
          </div>
          
          <div className="mt-2 bg-black/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black text-white uppercase border border-white/10 whitespace-nowrap shadow-lg group-hover:border-yellow-500/50 transition-colors">
            {p.name || 'JUGADOR'}
          </div>

          {isEditing && (
            <div className="absolute top-full mt-3 bg-neutral-900 border border-neutral-700 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[100] w-40 flex flex-col gap-3 animate-in fade-in zoom-in duration-200">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-neutral-500 uppercase">Dorsal</span>
                <input 
                  autoFocus
                  className="w-full bg-neutral-800 p-2 rounded-lg border border-neutral-700 text-sm font-bold text-yellow-500 text-center outline-none focus:border-yellow-500"
                  value={p.number}
                  onChange={(e) => updatePlayer(p.id, 'number', e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-neutral-500 uppercase">Nombre</span>
                <input 
                  className="w-full bg-neutral-800 p-2 rounded-lg border border-neutral-700 text-xs outline-none focus:border-yellow-500 text-white"
                  placeholder="Ej: Messi..."
                  value={p.name}
                  onChange={(e) => updatePlayer(p.id, 'name', e.target.value)}
                />
              </div>
              <button 
                onClick={() => setIsEditing(false)}
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black text-[10px] font-black py-2 rounded-lg uppercase transition-colors"
              >
                Confirmar
              </button>
            </div>
          )}
        </div>
      </div>
    </Draggable>
  );
};

const TeamCard = ({ title, team, setTeam, nodeRefs, accentColor }) => {
  const updatePlayer = (id, field, value) => {
    const updated = team.players.map(p => {
      if (p.id === id) {
        if (field === 'position') return { ...p, x: value.x, y: value.y };
        return { ...p, [field]: value };
      }
      return p;
    });
    setTeam({ ...team, players: updated });
  };

  return (
    <div className="bg-neutral-900/40 backdrop-blur-3xl border border-neutral-800 p-6 md:p-10 rounded-[3.5rem] shadow-2xl transition-all hover:bg-neutral-900/60">
      <header className="text-center mb-8">
        <span className={`text-[11px] font-black uppercase tracking-[0.6em] ${accentColor} brightness-125`}>{title}</span>
        <input 
          className="w-full bg-transparent mt-3 p-2 text-3xl font-black text-center outline-none border-b-2 border-white/5 focus:border-yellow-500 transition-all placeholder:text-neutral-800 uppercase italic tracking-tighter"
          placeholder="Nombre del Club"
          value={team.name}
          onChange={(e) => setTeam({...team, name: e.target.value})}
        />
        <div className="flex gap-4 mt-6">
          <div className="w-1/2 flex flex-col gap-1">
            <label className="text-[8px] font-bold text-neutral-600 uppercase tracking-widest text-left ml-2">Director Técnico</label>
            <input className="bg-black/40 p-3 rounded-xl border border-neutral-800 text-xs outline-none focus:border-yellow-500 text-white" placeholder="Nombre del DT" value={team.dt} onChange={(e) => setTeam({...team, dt: e.target.value})} />
          </div>
          <div className="w-1/2 flex flex-col gap-1">
            <label className="text-[8px] font-bold text-neutral-600 uppercase tracking-widest text-left ml-2">Esquema Táctico</label>
            <input className="bg-black/40 p-3 rounded-xl border border-neutral-800 text-xs text-center font-mono outline-none focus:border-yellow-500 text-yellow-500" placeholder="4-3-3" value={team.formation} onChange={(e) => setTeam({...team, formation: e.target.value})} />
          </div>
        </div>
      </header>

      <div className="relative w-full aspect-[3/4] bg-neutral-950 rounded-[3rem] border-4 border-neutral-900 overflow-hidden mb-8 shadow-inner group/field">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="h-full w-full border-2 border-white/20 m-4 rounded-2xl flex flex-col justify-between">
            <div className="h-28 w-56 border-2 border-white/20 border-t-0 mx-auto rounded-b-xl" />
            <div className="h-[2px] w-full bg-white/10" />
            <div className="h-28 w-56 border-2 border-white/20 border-b-0 mx-auto rounded-t-xl" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-white/20 rounded-full" />
        </div>

        {team.players.map((p) => {
          const refKey = `${title}-${p.id}`;
          if (!nodeRefs.current[refKey]) nodeRefs.current[refKey] = createRef();
          return (
            <PlayerCard key={p.id} p={p} updatePlayer={updatePlayer} nodeRef={nodeRefs.current[refKey]} />
          );
        })}
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em] text-center">Banquillo de Relevos</p>
        <div className="grid grid-cols-2 gap-3">
          {team.subs.map((s, i) => (
            <input 
              key={i} 
              className="bg-black/40 p-3 rounded-2xl text-[11px] border border-neutral-800 outline-none focus:border-blue-500 text-neutral-300 text-center transition-all hover:bg-black/60"
              placeholder={`Suplente ${i + 1}`} 
              value={s} 
              onChange={(e) => {
                const newSubs = [...team.subs];
                newSubs[i] = e.target.value;
                setTeam({...team, subs: newSubs});
              }} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default function MatchStudioV3() {
  const [mounted, setMounted] = useState(false);
  const nodeRefs = useRef({});

  const initial433 = () => [
    { id: 1, number: "?", name: "", x: 0, y: 320 },
    { id: 2, number: "?", name: "", x: 130, y: 180 },
    { id: 3, number: "?", name: "", x: 45, y: 180 },
    { id: 4, number: "?", name: "", x: -45, y: 180 },
    { id: 5, number: "?", name: "", x: -130, y: 180 },
    { id: 6, number: "?", name: "", x: 0, y: 40 },
    { id: 7, number: "?", name: "", x: 70, y: -40 },
    { id: 8, number: "?", name: "", x: -70, y: -40 },
    { id: 9, number: "?", name: "", x: 120, y: -180 },
    { id: 10, number: "?", name: "", x: 0, y: -230 },
    { id: 11, number: "?", name: "", x: -120, y: -180 },
  ];

  const [team1, setTeam1] = useState({ name: "", dt: "", formation: "", players: initial433(), subs: ["", "", "", ""] });
  const [team2, setTeam2] = useState({ name: "", dt: "", formation: "", players: initial433(), subs: ["", "", "", ""] });

  useEffect(() => setMounted(true), []);

  const copyPrompt = () => {
    const f = (t) => t.players.map(pl => `[${pl.number}] ${pl.name || 'Sin Nombre'}`).join(', ');
    
    const prompt = `Rol: Actúa como la dupla Mariano Closs y el Pollo Vignolo. Tu objetivo es realizar un relato de fútbol profesional, serio y con alta densidad estadística.

REGLA DE ORO (PROHIBIDO ANTICIPAR): 
* JAMÁS uses frases como "Prepárense para el empate", "Casi gol de...", "Se viene un momento emocionante" o "Atención que va a marcar".
* PROHIBIDO spoilear el resultado de la jugada antes de narrarla. El relato debe ser en tiempo real. Si hay un gol, debemos sentir la sorpresa. Si alguien erra, debemos sufrir el "casi" en el momento del impacto, no antes.

Instrucciones de Narración:
1. Datos de Élite: Al mencionar a un jugador clave, aporta datos reales de su carrera: clubes anteriores, palmarés, ciudad de origen o su técnica característica.
2. Estilo Closs: Usa su léxico técnico: "Atención que se viene", "Le va a dar...", "¡Gooool!", "¡Fabuloso!". Analizá el VAR con seriedad reglamentaria.
3. Estilo Vignolo: Aportá el análisis táctico y la pausa: "Es un momento para tener la pelota, Mariano", "Fijate el movimiento del 9".
4. Estructura de Jugada: Relatá la construcción -> El pase filtrado -> El remate -> ¡EL DESENLACE! (Grito de gol o lamento, pero solo al final).
5. Frecuencia: Relatos cada 10 minutos de partido. Si hay empate en los 90, hay tiempo extra y penales.

EQUIPO LOCAL: ${team1.name || 'Local'} (DT: ${team1.dt || 'Por definir'}) - Formación: ${team1.formation || '4-3-3'}
Titulares: ${f(team1)}
Suplentes: ${team1.subs.filter(s => s).join(', ')}

EQUIPO VISITANTE: ${team2.name || 'Visitante'} (DT: ${team2.dt || 'Por definir'}) - Formación: ${team2.formation || '4-3-3'}
Titulares: ${f(team2)}
Suplentes: ${team2.subs.filter(s => s).join(', ')}`;

    navigator.clipboard.writeText(prompt);
    alert("¡Prompt Blindado copiado! 🎙️");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-12 font-sans selection:bg-yellow-500/40">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16 space-y-2">
          <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">
            MATCH <span className="text-yellow-500 drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]">STUDIO</span>
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-neutral-800" />
            <p className="text-neutral-500 text-[10px] tracking-[0.8em] font-black uppercase">Visual Engine 2026</p>
            <div className="h-[1px] w-12 bg-neutral-800" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-14 mb-20">
          <TeamCard title="Local Side" team={team1} setTeam={setTeam1} nodeRefs={nodeRefs} accentColor="text-blue-500" />
          <TeamCard title="Away Side" team={team2} setTeam={setTeam2} nodeRefs={nodeRefs} accentColor="text-red-500" />
        </div>

        <div className="flex justify-center pb-20">
          <button 
            onClick={copyPrompt} 
            className="group relative px-16 py-8 md:px-32 md:py-12 bg-white text-black font-black text-2xl md:text-5xl rounded-[3rem] transition-all hover:scale-105 active:scale-95 shadow-[0_20px_80px_rgba(255,255,255,0.1)] overflow-hidden"
          >
            <span className="relative z-10 italic uppercase">¡Cantar Partido! 🎙️</span>
            <div className="absolute inset-0 bg-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      <style jsx global>{`
        body { background-color: #050505; }
        input::placeholder { color: #333; font-style: normal; }
      `}</style>
    </div>
  );
}