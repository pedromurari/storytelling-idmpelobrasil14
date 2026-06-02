import { useState, useEffect } from "react";

const MAPS_LINK = "https://maps.app.goo.gl/X4MZPoshSX2VMqJXA";
const INSTA_LINK = "https://www.instagram.com/institutodespertamente/";
const INSTA_HANDLE = "@institutodespertamente";

const RODAPE = `\n📲 Nos acompanhe no Instagram: ${INSTA_HANDLE}\n${INSTA_LINK}\n\n👥 Quer levar alguém? Fique à vontade — chame um dos ADMs do grupo para reservar a vaga do seu convidado! 🙏\n\n— Instituto DespertaMente`;

const msgs = [
  {
    id: 1, dia: "Terça-feira", data: "02/06", periodo: "Manhã", horario: "09h00",
    titulo: "A contagem regressiva começou!",
    corpo: `Bom dia! ☀️\n\nVocê está a *4 dias* de uma experiência que pode mudar a forma como você se vê, se conecta e se entende no mundo.\n\nNo sábado, 06/06, em Santos, o *IDM pelo Brasil* chega até você.\n\nUma manhã inteira — das 09h às 13h — dedicada ao seu autoconhecimento profundo através da Numerologia Pitagórica Sistêmica.\n\nPor apenas R$ 20 (material incluso + certificado reconhecido).\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n_(entrada na lateral do prédio, térreo)_\n\nJá deixo o link do Maps aqui para você salvar:\n🗺️ ${MAPS_LINK}`
  },
  {
    id: 2, dia: "Terça-feira", data: "02/06", periodo: "Tarde", horario: "17h30",
    titulo: "Você sabe por que se sente travada repetindo os mesmos padrões?",
    corpo: `Boa tarde! 🌅\n\nQuantas vezes você já se pegou pensando:\n\n_"Por que eu sempre faço isso?"_\n_"Por que meus relacionamentos repetem o mesmo ciclo?"_\n_"Por que eu sei o que preciso fazer mas não consigo?"_\n\nEsses padrões não são fraqueza sua. Eles têm uma origem — e têm uma linguagem.\n\nA Numerologia Pitagórica Sistêmica revela exatamente isso: os ciclos que moldam sua vida e como transformá-los.\n\nNo sábado, 06/06, das 09h às 13h, você vai entender o que os números da sua data de nascimento dizem sobre quem você é — de verdade.\n\n📍 Av. D. Ana Costa, 61 – Gonzaga, Santos _(entrada lateral, térreo)_\n🗺️ ${MAPS_LINK}`
  },
  {
    id: 3, dia: "Quarta-feira", data: "03/06", periodo: "Manhã", horario: "09h00",
    titulo: "3 dias para Santos — e se você finalmente se entendesse?",
    corpo: `Bom dia! 🌄\n\nFaltam *3 dias* para o IDM pelo Brasil em Santos.\n\nVocê já teve aquela sensação de que faz tudo certo, se dedica, se esforça... mas algo dentro de você parece que ainda não se encaixou?\n\nComo se você ainda não tivesse encontrado o seu lugar, o seu ritmo, o seu propósito real?\n\nIsso é o que a Numerologia Pitagórica Sistêmica ajuda a revelar.\n\nNo sábado você vai descobrir:\n🔢 O que seu número de nascimento diz sobre sua missão\n🔢 Os padrões que se repetem — e como transformá-los\n🔢 O dom que você ainda não aprendeu a usar plenamente\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n_(entrada na lateral do prédio · térreo)_\n🗺️ ${MAPS_LINK}\n\nSábado, 06/06 · 09h às 13h · R$ 20`
  },
  {
    id: 4, dia: "Quarta-feira", data: "03/06", periodo: "Tarde", horario: "17h30",
    titulo: '"Nunca me entendi tão bem em tão pouco tempo"',
    corpo: `Boa tarde! ✨\n\nSabe o que as mulheres mais dizem depois de participar do IDM pelo Brasil?\n\n_"Eu cheguei com medo de não me reconhecer no que fosse dito... e saí chorando de alívio. Finalmente me senti vista."_\n\n_"Nunca me entendi tão bem em tão pouco tempo."_\n\n_"Entendi por que eu me saboto toda vez que estou perto de conseguir."_\n\nNão é mágica. É autoconhecimento real — com base numerológica, sistêmica e profunda.\n\nE no sábado, isso chega em Santos.\n\n📍 Av. D. Ana Costa, 61 – Gonzaga, Santos\n_(entrada na lateral do prédio · térreo)_\n🗺️ ${MAPS_LINK}\n\n📅 06/06 · 09h às 13h · R$ 20 (material + certificado inclusos)`
  },
  {
    id: 5, dia: "Quinta-feira", data: "04/06", periodo: "Manhã", horario: "09h00",
    titulo: "Antevéspera — o que te espera no sábado",
    corpo: `Bom dia! ☀️\n\n*Dois dias para o IDM pelo Brasil em Santos!*\n\nMuitas mulheres chegam ao evento com aquela sensação de cansaço que não é só físico — é o cansaço de não se entender. De se cobrar sem saber o porquê. De buscar sem saber o que exatamente.\n\nNo sábado, das 09h às 13h, você vai viver:\n\n✅ Mergulho na Numerologia Pitagórica Sistêmica\n✅ Descoberta do seu Mapa Numerológico pessoal\n✅ Conexão com mulheres que, como você, buscam se conhecer mais\n✅ Material de apoio incluso\n✅ Certificado reconhecido ao final\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n_(entrada na lateral do prédio · térreo)_\n🗺️ ${MAPS_LINK}\n\nJá salva o Maps no celular para não ter dúvida no caminho. 😉`
  },
  {
    id: 6, dia: "Quinta-feira", data: "04/06", periodo: "Tarde", horario: "17h30",
    titulo: "Você não está perdida — você só ainda não se encontrou",
    corpo: `Boa tarde! 🌊\n\nÀs vezes a gente se sente assim: competente no trabalho, presente na família, forte para os outros... mas por dentro, uma pergunta que não sai da cabeça:\n\n_"Mas quem sou EU, de verdade?"_\n\nEssa pergunta não é frescura. É o chamado da sua alma pedindo atenção.\n\nE o IDM pelo Brasil foi criado exatamente para esse momento.\n\nNo sábado, em Santos, você vai ter 4 horas só suas — para se entender, se reconhecer e sair com uma clareza que vai mudar como você se vê.\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n_(entrada na lateral do prédio, térreo — não pela frente, sim pela lateral!)_\n🗺️ ${MAPS_LINK}\n\n📅 Sábado, 06/06 · 09h às 13h · R$ 20`
  },
  {
    id: 7, dia: "Sexta-feira", data: "05/06", periodo: "Manhã", horario: "09h00",
    titulo: "AMANHÃ é o dia! Salva o endereço agora ✅",
    corpo: `Bom dia! 🌟\n\n*Amanhã é o grande dia!*\n\nAntes de tudo: salva o endereço agora, já no Maps, para não ter stress amanhã de manhã procurando onde fica. 😉\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n🚪 *Entrada: lateral do prédio · Térreo*\n🗺️ ${MAPS_LINK}\n\nO prédio tem fachada com vidros azul-esverdeados e palmeiras na frente. A entrada não é pela frente — é pela *lateral*. Chegando lá, você já vai reconhecer!\n\n🕘 Das 09h às 13h — chegue com 10-15 min de antecedência para o credenciamento.\n\nAmanhã você não vem aprender sobre números.\n*Você vem aprender sobre VOCÊ.* 🙏✨`
  },
  {
    id: 8, dia: "Sexta-feira", data: "05/06", periodo: "Tarde", horario: "17h30",
    titulo: "Última chamada — e um lembrete importante",
    corpo: `Boa tarde! 🔔\n\nAmanhã, das 09h às 13h, a nossa turma vai se reunir para uma manhã de autoconhecimento profundo.\n\n*Amanhã você vai se ver de um jeito que nunca viu antes.* 🙏\n\n📍 *Av. D. Ana Costa, 61 – Gonzaga, Santos*\n🚪 Entrada pela *lateral* do prédio · Térreo\n🗺️ ${MAPS_LINK}\n\n🕘 Das 09h às 13h — chegue com 10-15 min de antecedência.\n\nTe esperamos lá! 💛`
  },
  {
    id: 9, dia: "Sábado", data: "06/06", periodo: "Manhã cedo", horario: "07h00–07h30",
    destaque: true,
    titulo: "BOM DIA! Hoje é o dia — endereço aqui 📍",
    corpo: `🌅 *Bom dia!*\n\n*HOJE É O DIA DO IDM PELO BRASIL EM SANTOS!*\n\nQue manhã especial está chegando para você! 🙏\n\nJá toma seu café, se arruma com calma e vem com o coração aberto — essa manhã vai marcar você.\n\n📍 *Local do evento:*\n*Av. D. Ana Costa, 61 – Gonzaga, Santos*\n🚪 *Entrada: lateral do prédio · Térreo*\n\nO prédio tem fachada com vidros azul-esverdeados e palmeiras na frente. *Não entre pela frente — a entrada é pela LATERAL.*\n\n🗺️ Clique aqui para abrir no Maps:\n${MAPS_LINK}\n\n🕘 *Horário:* Das 09h às 13h\n✅ Chegue com 10-15 min de antecedência para o credenciamento.\n☕ Tome um cafezinho antes — a manhã será intensa e deliciosa!\n\n*Nos vemos em instantes!* 💛✨`
  },
  {
    id: 10, dia: "Sábado", data: "06/06", periodo: "Abertura", horario: "09h00",
    destaque: true,
    titulo: "Estamos COMEÇANDO! Seja muito bem-vinda! 🎉",
    corpo: `🎉 *Estamos COMEÇANDO!*\n\n*Bem-vinda ao IDM pelo Brasil — Santos!*\n\nNesse exato momento, nossa turma da manhã está se reunindo para uma experiência única de autoconhecimento.\n\nSe você chegou: *que alegria ter você aqui!*\nPrepare-se — essa manhã vai te marcar de um jeito muito especial. 🙏\n\nSe você ainda está a caminho:\n📍 Av. D. Ana Costa, 61 – Gonzaga _(entrada lateral · térreo)_\n🗺️ ${MAPS_LINK}\nCorre, ainda dá tempo! 🏃‍♀️\n\n*Hoje, em Santos, algo especial começa.*\n\nCom muita gratidão,\n— Instituto DespertaMente 🙏💛✨`
  },
];

msgs.forEach(m => { m.texto = m.corpo + RODAPE; });
const diasUnicos = [...new Set(msgs.map(m => m.dia))];

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 2500); }}
      style={{ marginTop: 12, padding: "7px 18px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "inherit", transition: "all .2s", background: ok ? "rgba(52,199,89,.15)" : "rgba(255,255,255,.06)", border: `1px solid ${ok ? "rgba(52,199,89,.4)" : "rgba(255,255,255,.12)"}`, color: ok ? "#34c759" : "rgba(240,237,230,.6)" }}>
      {ok ? "✓ Copiado!" : "Copiar mensagem"}
    </button>
  );
}

function Card({ msg }) {
  const [open, setOpen] = useState(false);
  const isEv = !!msg.destaque;
  const accent = isEv ? "#E8A040" : "#C9A84C";
  return (
    <div style={{ background: open ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.02)", border: `1px solid ${open ? (isEv ? "rgba(232,160,64,.35)" : "rgba(201,168,76,.25)") : "rgba(255,255,255,.07)"}`, borderRadius: 12, marginBottom: 10, overflow: "hidden", transition: "all .25s" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", padding: "15px 18px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: 12, textAlign: "left" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 5 }}>
            <span style={{ background: `${accent}20`, color: accent, border: `1px solid ${accent}40`, borderRadius: 6, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>{msg.horario}</span>
            <span style={{ background: "rgba(255,255,255,.05)", color: "rgba(240,237,230,.4)", borderRadius: 6, padding: "1px 8px", fontSize: 11 }}>{msg.periodo}</span>
            {isEv && <span style={{ background: "rgba(232,160,64,.2)", color: "#E8A040", borderRadius: 6, padding: "1px 8px", fontSize: 11, fontWeight: 700 }}>EVENTO</span>}
          </div>
          <div style={{ color: "rgba(240,237,230,.85)", fontSize: 14, fontWeight: 500, lineHeight: 1.45 }}>{msg.titulo}</div>
        </div>
        <span style={{ color: accent, fontSize: 15, opacity: .7, flexShrink: 0, marginTop: 2, transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}>▾</span>
      </button>
      {open && (
        <div style={{ padding: "0 18px 18px", borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 16 }}>
          <pre style={{ fontFamily: "inherit", fontSize: 13.5, lineHeight: 1.8, color: "rgba(240,237,230,.8)", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{msg.texto}</pre>
          <CopyBtn text={msg.texto} />
        </div>
      )}
    </div>
  );
}

function DaySection({ dia, msgs }) {
  const [open, setOpen] = useState(true);
  const isEv = dia === "Sábado";
  return (
    <div style={{ marginBottom: 28 }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", background: isEv ? "linear-gradient(90deg,rgba(232,160,64,.12),rgba(201,168,76,.07))" : "rgba(255,255,255,.03)", border: `1px solid ${isEv ? "rgba(232,160,64,.25)" : "rgba(255,255,255,.07)"}`, borderRadius: 10, padding: "12px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, textAlign: "left" }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: isEv ? "#E8A040" : "#C9A84C", fontFamily: "'Georgia', serif" }}>{isEv ? "🎯 " : ""}{dia}</div>
          <div style={{ fontSize: 11, color: "rgba(240,237,230,.35)", marginTop: 2 }}>{msgs[0]?.data} · {msgs.length} mensagen{msgs.length > 1 ? "s" : ""}</div>
        </div>
        <span style={{ color: isEv ? "#E8A040" : "#C9A84C", fontSize: 14, transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}>▾</span>
      </button>
      {open && msgs.map(m => <Card key={m.id} msg={m} />)}
    </div>
  );
}

export default function App() {
  const [in_, setIn] = useState(false);
  useEffect(() => { setTimeout(() => setIn(true), 80); }, []);
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(150deg,#0b1521 0%,#0e1a2b 50%,#111f32 100%)", padding: "0 0 80px" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 700px 500px at 75% 5%,rgba(61,160,200,.04) 0%,transparent 70%),radial-gradient(ellipse 600px 600px at 5% 90%,rgba(201,168,76,.03) 0%,transparent 70%)" }} />
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 20px", position: "relative" }}>
        <div style={{ textAlign: "center", padding: "52px 0 44px", opacity: in_ ? 1 : 0, transform: in_ ? "none" : "translateY(-14px)", transition: "all .55s ease" }}>
          <div style={{ display: "inline-block", background: "rgba(201,168,76,.1)", border: "1px solid rgba(201,168,76,.22)", borderRadius: 100, padding: "4px 16px", fontSize: 11, color: "#C9A84C", letterSpacing: ".1em", fontWeight: 600, textTransform: "uppercase", marginBottom: 18 }}>Instituto DespertaMente</div>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(26px,6vw,42px)", fontWeight: 900, color: "#F0EDE6", lineHeight: 1.15, margin: "0 0 6px" }}>IDM pelo Brasil</h1>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(18px,4vw,28px)", fontWeight: 400, fontStyle: "italic", color: "#C9A84C", margin: "0 0 20px" }}>Santos — Edição 2025</h2>
          <p style={{ color: "rgba(240,237,230,.45)", fontSize: 14, lineHeight: 1.65, maxWidth: 400, margin: "0 auto 24px" }}>Sequência de mensagens · Turma Manhã (09h–13h) · Sábado 06/06</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            {[["📅","Sáb, 06/06"],["🕘","09h às 13h"],["📍","Gonzaga, Santos"],["💰","R$ 20"]].map(([ic,lb]) => (
              <span key={lb} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 8, padding: "6px 14px", fontSize: 12, color: "rgba(240,237,230,.6)", display: "flex", alignItems: "center", gap: 5 }}>{ic} {lb}</span>
            ))}
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "16px 24px", marginBottom: 28, display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 12, opacity: in_ ? 1 : 0, transition: "all .55s ease .15s" }}>
          {[["10","mensagens"],["4","dias"],["2×","por dia"],["1","turma"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#C9A84C", fontFamily: "'Georgia',serif" }}>{n}</div>
              <div style={{ fontSize: 10, color: "rgba(240,237,230,.35)", textTransform: "uppercase", letterSpacing: ".07em" }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(61,160,200,.06)", border: "1px solid rgba(61,160,200,.18)", borderRadius: 10, padding: "12px 16px", marginBottom: 32, fontSize: 13, color: "rgba(240,237,230,.6)", lineHeight: 1.7, opacity: in_ ? 1 : 0, transition: "all .55s ease .25s" }}>
          💡 <strong style={{ color: "rgba(61,160,200,.9)" }}>Como usar:</strong> Clique em cada mensagem para expandir. Toque em <em>"Copiar mensagem"</em> e cole direto no WhatsApp. O endereço, link do Maps e Instagram já estão inclusos em todas.
        </div>
        <div style={{ opacity: in_ ? 1 : 0, transform: in_ ? "none" : "translateY(16px)", transition: "all .55s ease .35s" }}>
          {diasUnicos.map(dia => <DaySection key={dia} dia={dia} msgs={msgs.filter(m => m.dia === dia)} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 48, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,.06)" }}>
          <p style={{ color: "rgba(240,237,230,.2)", fontSize: 12 }}>Instituto DespertaMente · IDM pelo Brasil · Santos 2025</p>
          <a href={INSTA_LINK} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 8, color: "#C9A84C", fontSize: 12, textDecoration: "none", opacity: .5 }}>{INSTA_HANDLE} ↗</a>
        </div>
      </div>
    </div>
  );
}
