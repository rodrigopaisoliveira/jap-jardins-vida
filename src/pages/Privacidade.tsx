const EMAIL = "jap.jardinscomvida@hotmail.com";

const linkClass = "text-primary underline";

const sections = [
  {
    title: "1. Responsável pelo tratamento",
    body: (
      <>
        <p>
          O responsável pelo tratamento dos dados pessoais recolhidos neste site é a JAP
          Serviços Manutenção Piscinas e Jardins, com morada no Centro Comercial Santiago,
          R. Lúcio Borges da Costa, Loja 12, 2950-255 Palmela.
        </p>
        <p>
          Para qualquer questão sobre os seus dados pode contactar-nos através do email{" "}
          <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a> ou do telefone
          962 814 314.
        </p>
      </>
    ),
  },
  {
    title: "2. Que dados recolhemos",
    body: (
      <>
        <p>Recolhemos apenas os dados que nos envia voluntariamente:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>
            <strong>Pedidos de orçamento e contactos:</strong> nome, email, telefone e a
            descrição do serviço pretendido.
          </li>
          <li>
            <strong>Candidaturas (Recrutamento):</strong> nome, contactos, a mensagem que
            escrever e o currículo e outros documentos que decidir anexar.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Para que usamos os seus dados",
    body: (
      <>
        <p>
          Os dados de pedidos de orçamento servem apenas para responder ao pedido, preparar
          o orçamento e prestar o serviço, com base nas diligências pré-contratuais feitas a
          seu pedido (artigo 6.º, n.º 1, alínea b) do RGPD).
        </p>
        <p>
          Os dados de candidaturas servem apenas para avaliar a candidatura no âmbito do
          recrutamento, com base no seu consentimento (artigo 6.º, n.º 1, alínea a) do
          RGPD).
        </p>
        <p>Não usamos os seus dados para publicidade.</p>
      </>
    ),
  },
  {
    title: "4. Como funcionam os formulários",
    body: (
      <p>
        Os formulários deste site não guardam dados no site. Ao submeter, abre-se o seu
        programa de email com a mensagem já preenchida, que é enviada por si para o nosso
        endereço. Os dados ficam apenas na nossa caixa de correio.
      </p>
    ),
  },
  {
    title: "5. Durante quanto tempo guardamos os dados",
    body: (
      <p>
        Os dados de pedidos de orçamento são guardados durante o tempo necessário para
        responder e prestar o serviço, e pelo período exigido por obrigações legais. Os
        dados de candidaturas são guardados enquanto decorrer o processo de recrutamento
        ou até retirar o seu consentimento.
      </p>
    ),
  },
  {
    title: "6. Partilha de dados",
    body: (
      <p>
        Não vendemos nem cedemos os seus dados a terceiros, salvo quando a lei o exija.
      </p>
    ),
  },
  {
    title: "7. Serviços de terceiros",
    body: (
      <p>
        Este site usa o Google Maps para mostrar a nossa localização e o Google Fonts para
        os tipos de letra. Ao carregar estas funcionalidades, o seu browser comunica com
        servidores da Google, que podem registar dados técnicos como o endereço IP. O
        botão de WhatsApp só abre uma conversa se clicar nele. Não usamos cookies de
        publicidade nem ferramentas de análise estatística.
      </p>
    ),
  },
  {
    title: "8. Os seus direitos",
    body: (
      <>
        <p>
          Nos termos do RGPD, tem direito a aceder aos seus dados, retificá-los, apagá-los,
          limitar ou opor-se ao seu tratamento, à portabilidade dos dados e a retirar o
          consentimento a qualquer momento. Para exercer estes direitos basta enviar um
          email para <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>.
        </p>
        <p>
          Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de
          Dados (CNPD), em{" "}
          <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className={linkClass}>
            www.cnpd.pt
          </a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Alterações a esta política",
    body: (
      <p>
        Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta
        página.
      </p>
    ),
  },
];

const Privacidade = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Política de Privacidade</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90 animate-slide-up">
            Como tratamos os dados pessoais que nos confia.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
                <div className="space-y-3 text-muted-foreground leading-relaxed">{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacidade;
