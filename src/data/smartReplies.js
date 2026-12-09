// ADICIONADO - Atendimento inteligente em TODOS os serviços
// getSmartReply(device, texto) -> string ou null | Só leitura, não altera lógica atual
function norm(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}
function canonDevice(d) {
  d = norm(d)
  if (d.includes('notebook') || d.includes('laptop') || d.includes('computador') || d.includes('pc')) return 'notebook'
  if (d.includes('impressora') || d.includes('print')) return 'impressora'
  if (d.includes('celular') || d.includes('telefone') || d.includes('iphone') || d.includes('samsung') || d.includes('xiaomi')) return 'celular'
  if (d.includes('televisor') || d.includes('tv') || d.includes('televisao')) return 'televisor'
  if (d.includes('microondas') || d.includes('micro-ondas')) return 'microondas'
  if (d.includes('mesa de som') || d.includes('mesa')) return 'mesa de som'
  if (d.includes('caixa de som') || d === 'som' || d.includes('【entity-jbl¦canonical_name=JBL】') && d.includes('som')) return 'caixa de som'
  if (d.includes('microfone') || d.includes('mic')) return 'microfone'
  if (d.includes('bateria')) return 'bateria'
  if (d.includes('hoverboard') || d.includes('hover')) return 'hoverboard'
  return d
}
const RULES = [
  // NOTEBOOK
  { device: 'notebook', keys: ['nao liga', 'nao inicia', 'apagado', 'morto', 'tela preta'], tip: 'Provável causa: fonte, bateria ou placa. A gente testa na hora aqui, orçamento grátis.' },
  { device: 'notebook', keys: ['tela quebrada', 'tela trincada', 'quebrou a tela', 'tela piscando', 'sem imagem'], tip: 'Provável causa: tela ou cabo flat. Temos troca de tela com teste na hora.' },
  { device: 'notebook', keys: ['lento', 'travando', 'demora', 'pesado'], tip: 'Provável causa: HD cheio ou sistema pesado. Fazemos otimização e upgrade para SSD.' },
  { device: 'notebook', keys: ['esquenta', 'desliga sozinho', 'ventilador', 'barulho', 'quente'], tip: 'Provável causa: superaquecimento / pasta térmica. Fazemos limpeza interna completa.' },
  { device: 'notebook', keys: ['nao carrega', 'carregador', 'bateria', 'nao segura carga'], tip: 'Provável causa: carregador, conector ou bateria. Testamos com fonte original na hora.' },
  { device: 'notebook', keys: ['teclado', 'tecla', 'digita sozinho', 'nao digita'], tip: 'Provável causa: teclado com defeito ou sujeira. Fazemos limpeza ou troca do teclado.' },
  { device: 'notebook', keys: ['wifi', 'sem internet', 'nao conecta', 'sem rede'], tip: 'Provável causa: placa Wi-Fi, driver ou roteador. Testamos a conexão aqui na hora.' },
  { device: 'notebook', keys: ['virus', 'senha', 'esqueci', 'formatar', 'windows'], tip: 'Fazemos formatação, remoção de vírus e recuperação de acesso com backup dos seus arquivos.' },
  // IMPRESSORA
  { device: 'impressora', keys: ['nao imprime', 'nao puxa', 'atolou', 'papel preso', 'papel atolado'], tip: 'Provável causa: rolo ou papel atolado. Fazemos limpeza e destravamento na hora.' },
  { device: 'impressora', keys: ['mancha', 'falha', 'borrado', 'listra', 'claro', 'fraco'], tip: 'Provável causa: cartucho / cabeça suja. Fazemos limpeza e alinhamento.' },
  { device: 'impressora', keys: ['cartucho', 'tinta', 'toner', 'trocar'], tip: 'Fazemos troca de cartucho / toner e teste de impressão na hora.' },
  { device: 'impressora', keys: ['wifi', 'nao conecta', 'sem rede', 'nao aparece'], tip: 'Provável causa: configuração Wi-Fi ou driver. Configuramos aqui pra você.' },
  // CELULAR
  { device: 'celular', keys: ['nao liga', 'apagado', 'morto', 'tela preta'], tip: 'Provável causa: bateria, conector ou placa. Testamos na hora, diagnóstico grátis.' },
  { device: 'celular', keys: ['nao carrega', 'carregador', 'bateria', 'descarrega rapido', 'descarrega'], tip: 'Provável causa: conector, cabo ou bateria. Testamos na hora, troca rápida.' },
  { device: 'celular', keys: ['molhou', 'agua', 'caiu na agua', 'choveu'], tip: 'Não ligue ele! Traz logo que fazemos limpeza anticorrosiva. Quanto antes, maior a chance de salvar.' },
  { device: 'celular', keys: ['tela quebrada', 'trincada', 'quebrou', 'tela rachada'], tip: 'Fazemos troca de tela com teste na hora e garantia.' },
  { device: 'celular', keys: ['lento', 'travando', 'esquenta', 'quente'], tip: 'Provável causa: sistema cheio ou bateria. Fazemos otimização e teste.' },
  { device: 'celular', keys: ['sem sinal', 'sem chip', 'sem som', 'camera', 'microfone'], tip: 'Testamos sinal, áudio, câmera e microfone na hora pra achar o defeito.' },
  // TELEVISOR
  { device: 'televisor', keys: ['nao liga', 'apagada', 'sem imagem', 'tela preta'], tip: 'Provável causa: fonte ou placa. Fazemos diagnóstico com teste na hora.' },
  { device: 'televisor', keys: ['sem som', 'chiado', 'sem audio', 'baixo'], tip: 'Provável causa: alto-falante ou placa de áudio. Testamos na hora.' },
  { device: 'televisor', keys: ['mancha', 'listra', 'tela quebrada', 'trincada'], tip: 'Avaliamos se vale a troca da tela ou da placa. Orçamento grátis.' },
  { device: 'televisor', keys: ['desliga sozinha', 'reinicia', 'pisca'], tip: 'Provável causa: fonte ou placa principal. Testamos na hora.' },
  { device: 'televisor', keys: ['wifi', 'sem internet', 'nao conecta', 'controle'], tip: 'Configuramos Wi-Fi, controle e apps. Traz que resolvemos na hora.' },
  // MICROONDAS
  { device: 'microondas', keys: ['nao esquenta', 'frio', 'nao aquece'], tip: 'Provável causa: magnetron ou capacitor. É um dos consertos que mais fazemos aqui.' },
  { device: 'microondas', keys: ['faisca', 'barulho', 'estalo', 'cheiro de queimado', 'queimado'], tip: 'Desliga da tomada e não usa mais! Pode ser placa de mica ou capacitor. Traz que a gente resolve.' },
  { device: 'microondas', keys: ['prato nao gira', 'nao gira', 'prato parado'], tip: 'Provável causa: motor do prato ou acoplador. Troca rápida.' },
  { device: 'microondas', keys: ['nao liga', 'apagado', 'sem luz', 'porta'], tip: 'Provável causa: fusível, porta ou placa. Testamos na hora.' },
  // CAIXA DE SOM
  { device: 'caixa de som', keys: ['sem som', 'nao toca', 'mudo', 'nao liga'], tip: 'Provável causa: amplificador ou fonte. Testamos na hora.' },
  { device: 'caixa de som', keys: ['chiado', 'ruido', 'estalo', 'estalando'], tip: 'Provável causa: potenciômetro, capacitor ou falante. Fazemos limpeza e troca.' },
  { device: 'caixa de som', keys: ['bluetooth', 'nao conecta', 'nao pareia'], tip: 'Provável causa: módulo Bluetooth ou bateria. Testamos pareamento na hora.' },
  { device: 'caixa de som', keys: ['bateria', 'nao carrega', 'descarrega rapido'], tip: 'Provável causa: bateria viciada ou fonte. Testamos a carga real na hora.' },
  // MICROFONE
  { device: 'microfone', keys: ['sem som', 'nao funciona', 'baixo', 'mudo', 'nao liga'], tip: 'Provável causa: cápsula, cabo ou bateria. Testamos na hora.' },
  { device: 'microfone', keys: ['chiado', 'ruido', 'interferencia', 'apito'], tip: 'Provável causa: interferência ou cabo. Testamos com outro receptor na hora.' },
  { device: 'microfone', keys: ['bateria', 'nao carrega', 'pilha'], tip: 'Testamos bateria, receptor e transmissor. Troca rápida.' },
  // BATERIA JBL
  { device: 'bateria', keys: ['nao carrega', 'nao segura', 'descarrega', 'viciada', 'inchada', 'estufada'], tip: 'Provável causa: bateria viciada ou fonte. Testamos a carga real na hora. Se estiver inchada, não usa mais, traz pra trocar.' },
  { device: 'bateria', keys: ['nao liga', 'apagada', 'morta'], tip: 'Testamos bateria e placa. Diagnóstico grátis na hora.' },
  // MESA DE SOM
  { device: 'mesa de som', keys: ['sem som', 'canal', 'nao sai som', 'mudo'], tip: 'Provável causa: canal, fader ou fonte. Testamos canal por canal na hora.' },
  { device: 'mesa de som', keys: ['chiado', 'ruido', 'estalo', 'apito'], tip: 'Provável causa: potenciômetro, fader ou capacitor. Fazemos limpeza e troca.' },
  { device: 'mesa de som', keys: ['xlr', 'p10', 'entrada', 'usb', 'bluetooth'], tip: 'Testamos todas as entradas XLR / P10 / USB / Bluetooth. Traz que resolvemos.' },
  { device: 'mesa de som', keys: ['potenciometro', 'fader', 'volume', 'baixo'], tip: 'Provável causa: potenciômetro ou fader sujo. Fazemos limpeza profissional.' },
  // HOVERBOARD
  { device: 'hoverboard', keys: ['nao liga', 'nao carrega', 'apita', 'pisca', 'apagado'], tip: 'Provável causa: bateria ou placa. Não força, traz que testamos com segurança.' },
  { device: 'hoverboard', keys: ['desequilibrado', 'puxa pra um lado', 'roda', 'travada', 'vibra'], tip: 'Provável causa: sensor, motor ou roda. Testamos equilíbrio e motor na hora.' },
  { device: 'hoverboard', keys: ['bateria', 'descarrega', 'inchada'], tip: 'Se a bateria inchou, não carrega mais! Traz pra trocar com segurança.' },
]
export function getSmartReply(device, text) {
  const d = canonDevice(device)
  const t = norm(text)
  if (!t || t.length < 3) return null
  for (const r of RULES) {
    if (d === r.device && r.keys.some((k) => t.includes(k))) return r.tip
  }
  if (t.includes('nao liga')) return 'Provável causa: fonte ou placa. Traz que testamos na hora, orçamento grátis.'
  if (t.includes('nao carrega')) return 'Provável causa: fonte, cabo ou bateria. Testamos na hora.'
  if (t.includes('chiado') || t.includes('ruido')) return 'Provável causa: potenciômetro ou capacitor. Fazemos limpeza e teste na hora.'
  if (t.includes('molhou') || t.includes('agua')) return 'Não ligue! Traz logo que fazemos limpeza anticorrosiva.'
  return null
}
