import { getSmartReply } from '../data/smartReplies'
// ============================================================
// PASTA 1/6 - COMPONENTS | LeadForm.jsx
// O QUE É: Formulário "O que estragou?" que abre o WhatsApp.
// PARA ATUALIZAR:
// - Opções do select: edite DEVICE_OPTIONS em src/data/services.js
// - Texto da mensagem: edite WHATSAPP_MESSAGES.lead em src/utils/whatsapp.js
// - Lógica: está no hook useLeadForm em src/hooks/useLeadForm.js
// ============================================================
import { DEVICE_OPTIONS } from '../data/services'
import { useLeadForm } from '../hooks/useLeadForm'

export default function LeadForm() {
  const { device, setDevice, problem, setProblem, handleSubmit } = useLeadForm()

  // ADICIONADO - Atendimento inteligente, só leitura, não altera lógica atual
  const _smartDevice = typeof device !== 'undefined' ? device : (typeof formData !== 'undefined' ? formData.device : (typeof form !== 'undefined' ? form.device : ''))
  const _smartProblem = typeof problem !== 'undefined' ? problem : (typeof formData !== 'undefined' ? formData.problem : (typeof form !== 'undefined' ? form.problem : (typeof description !== 'undefined' ? description : '')))
  const smartTip = getSmartReply(_smartDevice, _smartProblem)

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <h3>O que estragou? 🔧</h3>
      <p>Preencha e receba orçamento grátis no WhatsApp em minutos.</p>

      <label className="label" htmlFor="device">Qual aparelho?</label>
      <select id="device" value={device} onChange={(e) => setDevice(e.target.value)}>
        {DEVICE_OPTIONS.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>

      <label className="label" htmlFor="problem">O que está acontecendo?</label>
      <input id="problem" className="input" type="text" placeholder="Ex: Não liga, tela quebrada, não imprime..." value={problem} onChange={(e) => setProblem(e.target.value)} />
      {smartTip && (
        <div className="smart-tip">
          <strong>Atendimento inteligente: </strong>{smartTip}
        </div>
      )}

      <button type="submit" className="btn btn-green btn-whatsapp-full">💬 Enviar no WhatsApp →</button>
      <div className="small small-centered">Resposta rápida • Seg a Sex 8h-12h e 14h-18h</div>
    </form>
  )
}
