import type { Metadata } from 'next'
import OrbitBackground from '../components/OrbitBackground'
import SectionReveal from '../components/SectionReveal'

export const metadata: Metadata = {
  title: 'Políticas',
  description: 'Política de privacidade, termos de uso, cookies e conformidade com a LGPD da VERBO.',
}

export default function PoliticasPage() {
  return (
    <>
      <section className="min-h-[45vh] flex items-center pt-[72px] relative overflow-hidden">
        <OrbitBackground intensity={0.5} />
        <div className="relative z-10 max-w-6xl mx-auto px-[5%] w-full">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-6">Legal</span></SectionReveal>
          <SectionReveal delay={0.1}><h1 className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-4">Políticas <span className="gradient-text">e Termos</span></h1></SectionReveal>
          <SectionReveal delay={0.2}><p className="text-xl text-[#7A9BB5] max-w-lg">Transparência e respeito são parte dos nossos valores.</p></SectionReveal>
        </div>
      </section>

      <section className="py-16 px-[5%]">
        <div className="max-w-6xl mx-auto flex gap-12 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block w-52 flex-shrink-0 sticky top-24">
            <div className="bg-white/[0.03] border border-[rgba(11,181,233,0.15)] rounded-2xl p-5">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-widest text-[#7A9BB5] mb-4">Índice</h4>
              {['Privacidade','Termos','Cookies','LGPD'].map((l, i) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="block py-2 px-3 rounded-lg text-[#7A9BB5] hover:text-[#0BB5E9] hover:bg-[rgba(11,181,233,0.08)] text-sm transition-all duration-200 mb-1">
                  {['Política de Privacidade','Termos de Uso','Política de Cookies','LGPD'][i]}
                </a>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 space-y-16">
            {[
              {
                id: 'privacidade', title: 'Política de Privacidade',
                content: [
                  { h: null, p: 'A VERBO Telecomunicações Ltda. está comprometida com a proteção da sua privacidade. Esta Política descreve como coletamos, usamos e protegemos suas informações pessoais.' },
                  { h: 'Dados que coletamos', p: 'Coletamos informações fornecidas diretamente, como nome, empresa, e-mail e telefone em formulários de contato. Também coletamos dados de navegação de forma anônima para melhorar nossa plataforma.' },
                  { h: 'Como usamos seus dados', p: 'Utilizamos seus dados para prestar os serviços contratados, enviar comunicações relevantes, realizar suporte técnico e cumprir obrigações legais.' },
                  { h: 'Segurança', p: 'Adotamos medidas técnicas e organizacionais para proteger seus dados, incluindo criptografia SSL, controle de acesso e monitoramento contínuo.' },
                ]
              },
              {
                id: 'termos', title: 'Termos de Uso',
                content: [
                  { h: null, p: 'Ao utilizar os serviços da VERBO, você concorda com estes Termos de Uso. Leia com atenção antes de contratar ou utilizar qualquer solução VERBO.' },
                  { h: 'Uso permitido', p: 'O serviço destina-se exclusivamente ao uso legítimo e lícito. É proibido utilizar nossa infraestrutura para atividades ilegais, envio de spam ou ataques cibernéticos.' },
                  { h: 'Responsabilidades', p: 'A VERBO compromete-se a manter o serviço disponível conforme o SLA contratado. O cliente é responsável pela segurança de sua rede interna.' },
                  { h: 'Suspensão e cancelamento', p: 'A VERBO reserva-se o direito de suspender serviços em caso de inadimplência ou uso indevido, com notificação prévia de 48 horas.' },
                ]
              },
              {
                id: 'cookies', title: 'Política de Cookies',
                content: [
                  { h: null, p: 'Utilizamos cookies para melhorar sua experiência em nosso site, analisar o tráfego e personalizar conteúdo.' },
                  { h: 'Tipos de cookies', p: 'Essenciais: necessários para o funcionamento básico. Analíticos: nos ajudam a entender como você usa o site (Google Analytics com IP anonimizado). Funcionais: lembram suas preferências.' },
                  { h: 'Como gerenciar', p: 'Você pode gerenciar ou desativar cookies nas configurações do seu navegador. A desativação de cookies essenciais pode afetar o funcionamento do site.' },
                ]
              },
              {
                id: 'lgpd', title: 'LGPD — Lei Geral de Proteção de Dados',
                content: [
                  { h: null, p: 'A VERBO está em conformidade com a Lei nº 13.709/2018 (LGPD). Como titular dos seus dados pessoais, você possui direitos garantidos por lei.' },
                  { h: 'Seus direitos', p: 'Confirmação de existência de tratamento; acesso aos dados; correção de dados incorretos; anonimização ou eliminação de dados desnecessários; portabilidade; revogação do consentimento a qualquer momento.' },
                  { h: 'DPO e canal de contato', p: 'Nosso Encarregado de Proteção de Dados (DPO) está disponível em privacidade@verbo.com.br. Respondemos solicitações em até 15 dias úteis, conforme a LGPD.' },
                ]
              },
            ].map(section => (
              <SectionReveal key={section.id}>
                <div id={section.id} className="pb-16 border-b border-[rgba(11,181,233,0.08)] last:border-none">
                  <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
                  {section.content.map((block, i) => (
                    <div key={i}>
                      {block.h && <h3 className="text-base font-semibold mt-6 mb-2 text-white">{block.h}</h3>}
                      <p className="text-[#7A9BB5] leading-[1.85] text-[0.925rem] mb-3">{block.p}</p>
                    </div>
                  ))}
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
