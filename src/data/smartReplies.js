function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function canonDevice(d){d=norm(d);if(d.includes('notebook')||d.includes('laptop')||d.includes('computador'))return 'notebook';if(d.includes('impressora'))return 'impressora';if(d.includes('celular')||d.includes('telefone')||d.includes('iphone'))return 'celular';if(d.includes('televisor')||d.includes('televisao')||d.includes('tv'))return 'televisor';if(d.includes('microondas'))return 'microondas';if(d.includes('mesa'))return 'mesa de som';if(d.includes('caixa'))return 'caixa de som';if(d.includes('microfone')||d.includes('mic'))return 'microfone';if(d.includes('bateria'))return 'bateria';if(d.includes('hover'))return 'hoverboard';return d}
const QUATRO_RULES=[
 {keys:['conector quebrado','conector danificado','conector torto','entrada quebrada','pino quebrado','conector'],tip:'Conector quebrado / danificado. Entrada de carga / USB / HDMI solta ou quebrada. Trocamos o conector na hora com teste.'},
 {keys:['nao da imagem','nao da video','nao aparece imagem','sem imagem','tela preta','tela apagada','sem video'],tip:'Não dá imagem / tela preta. Pode ser tela, cabo flat, backlight ou placa. Testamos com tela externa na hora, orçamento grátis.'},
 {keys:['nao carrega','nao carrega nada','nao segura carga','so carrega de lado','carrega de lado'],tip:'Não carrega. O mais comum: conector quebrado, cabo / fonte fraca ou bateria viciada. Testamos conector, fonte original e bateria na hora.'},
 {keys:['tela','display','visor'],tip:'Problema de tela. Pode ser tela quebrada, cabo flat ou placa. Testamos tela nova na hora, orçamento grátis.'},
]
const TV_SO_SAI_AUDIO_RULES=[
 {keys:['so sai audio','so sai som','so tem som','so tem audio','sai som mas','tem som mas','com som sem imagem','som sem imagem'],tip:'TV só sai áudio, sem imagem. Provável causa: backlight, tela ou placa T-Con. Testamos backlight e placa na hora.'},
]
const TV_SEM_AUDIO_RULES=[
 {keys:['nao sai audio','nao sai som','sem som','sem audio','mudo'],tip:'TV sem áudio. O mais comum: alto-falante da TV, cabo HDMI ou configuração. Testamos alto-falante e placa de áudio na hora.'},
]
const RULES=[
 {device:'notebook',keys:['nao liga','nao inicia'],tip:'Provável causa: fonte, bateria ou placa. Testamos na hora.'},
 {device:'impressora',keys:['nao imprime','papel atolado'],tip:'Provável causa: rolo ou papel atolado. Fazemos destravamento na hora.'},
 {device:'celular',keys:['nao liga','tela quebrada'],tip:'Testamos bateria, conector e tela na hora.'},
 {device:'microondas',keys:['nao esquenta','faisca'],tip:'Provável causa: magnetron ou capacitor. É o que mais fazemos aqui.'},
]
const GENERAL_RULES=[
 {keys:['nao liga','apagado'],tip:'O mais comum: fonte ou placa. Traz que testamos na hora.'},
 {keys:['esquenta','quente'],tip:'O mais comum: poeira e pasta térmica seca. Fazemos limpeza completa.'},
]
export function getSmartReply(device,text){
  const d=canonDevice(device);const t=norm(text);
  if(!t||t.length<3)return null;
  for(const r of QUATRO_RULES){if(r.keys.some(k=>t.includes(k)))return r.tip}
  for(const r of TV_SO_SAI_AUDIO_RULES){if(r.keys.some(k=>t.includes(k)))return r.tip}
  if((d==='televisor'||t.includes('tv'))&&(t.includes('audio')||t.includes('som'))){
    for(const r of TV_SEM_AUDIO_RULES){if(r.keys.some(k=>t.includes(k)))return r.tip}
  }
  for(const r of RULES){if(d===r.device&&r.keys.some(k=>t.includes(k)))return r.tip}
  for(const r of GENERAL_RULES){if(r.keys.some(k=>t.includes(k)))return r.tip}
  return null
}
