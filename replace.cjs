const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/bg-zinc-950/g, 'bg-black');
content = content.replace(/text-blue-400/g, 'text-zinc-300');
content = content.replace(/text-emerald-400/g, 'text-white');
content = content.replace(/text-yellow-400/g, 'text-zinc-300');
content = content.replace(/text-orange-500/g, 'text-zinc-500');
content = content.replace(/text-red-400/g, 'text-zinc-400');
content = content.replace(/bg-blue-600\/20/g, 'bg-white/5');
content = content.replace(/bg-blue-600/g, 'bg-white text-black');
content = content.replace(/hover:bg-blue-500/g, 'hover:bg-zinc-200');
content = content.replace(/bg-blue-500\/10/g, 'bg-white/10');
content = content.replace(/bg-blue-500/g, 'bg-white');
content = content.replace(/bg-emerald-400/g, 'bg-white');
content = content.replace(/bg-emerald-500\/10/g, 'bg-white/5');
content = content.replace(/bg-emerald-500\/5/g, 'bg-white/5');
content = content.replace(/bg-yellow-500\/10/g, 'bg-white/5');
content = content.replace(/border-blue-500\/20/g, 'border-white/10');
content = content.replace(/border-emerald-500\/30/g, 'border-white/20');
content = content.replace(/from-yellow-400/g, 'from-white');
content = content.replace(/to-orange-500/g, 'to-zinc-500');
content = content.replace(/from-emerald-500\/5/g, 'from-white/5');
content = content.replace(/to-emerald-500\/5/g, 'to-white/5');
content = content.replace(/decoration-red-500\/30/g, 'decoration-zinc-500/50');
content = content.replace(/shadow-\[0_0_40px_rgba\(37,99,235,0\.4\)\]/g, 'shadow-[0_0_40px_rgba(255,255,255,0.2)]');

fs.writeFileSync('src/App.tsx', content);
