import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandIcon from '../../../components/ui/BrandIcon.jsx';

/**
 * Texto alinhado ao produto simplificado: uso local, sem login, sem nuvem e
 * backup manual. Ainda requer revisão jurídica e canal oficial de contato
 * antes do lançamento público.
 */
export default function TermosPage() {
  return (
    <div className="min-h-screen bg-paper px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] dark:bg-ink-900 md:py-12">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-ink-300 hover:text-ink-500 mb-6 transition-colors">
          <ArrowLeft size={15} strokeWidth={2} />
          Voltar
        </Link>

        <div className="flex items-center gap-2.5 mb-6">
          <BrandIcon size={36} className="w-9 h-9 shrink-0" />
          <h1 className="font-display text-xl md:text-2xl font-semibold text-ink-900 dark:text-ink-50">
            Termos de Uso — Livro de Contas
          </h1>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none flex flex-col gap-5 text-sm text-ink-700 dark:text-ink-100 leading-relaxed">
          <p className="text-xs text-ink-300 italic">
            Última atualização: 12/12/2026.
          </p>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">1. O que é o Livro de Contas</h2>
            <p>
              O Livro de Contas é um aplicativo simples de organização financeira pessoal. Ele permite anotar contas
              e receitas, marcar pagamentos, organizar categorias, planejar limites do mês e fechar o capítulo mensal.
              É uma ferramenta de apoio e não presta serviços bancários, contábeis, de investimento ou consultoria financeira.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">2. Sem login e sem nuvem</h2>
            <p>
              Você não precisa criar conta para usar o aplicativo. Suas anotações ficam neste aparelho e não são
              sincronizadas automaticamente. Por isso, proteger o aparelho e guardar backups é responsabilidade sua.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">3. Backup manual</h2>
            <p>
              Em Opções, você pode salvar e restaurar um arquivo de backup. Guarde a cópia fora do celular antes de
              desinstalar o aplicativo, limpar seus dados ou trocar de aparelho. Restaurar um backup substitui os
              dados atuais após confirmação. Sem um arquivo salvo, dados perdidos podem não ser recuperados.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">4. Uso aceitável</h2>
            <p>
              Você não deve usar o Livro de Contas para fins ilegais, tentar acessar dados de terceiros, explorar falhas,
              distribuir versões modificadas como se fossem oficiais ou interferir no funcionamento e na segurança do aplicativo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">5. Apagar dados</h2>
            <p>
              Em Opções, você pode apagar os dados guardados neste aparelho. Essa ação é permanente para os dados
              locais e não apaga arquivos de backup salvos por você em outro lugar.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">6. Disponibilidade e responsabilidade</h2>
            <p>
              Trabalhamos para manter o aplicativo estável, mas não garantimos operação ininterrupta ou ausência total
              de erros. Confira valores, datas e cálculos antes de tomar decisões. Na extensão permitida pela legislação,
              não nos responsabilizamos por decisões financeiras tomadas com base no aplicativo nem por perda de dados
              decorrente da ausência de backup, falha do aparelho ou ação do próprio usuário.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">7. Propriedade intelectual</h2>
            <p>
              A marca, a identidade visual, os textos e o software do Livro de Contas são protegidos pela legislação
              aplicável. Estes termos concedem apenas uma licença pessoal, limitada, não exclusiva e revogável para
              utilizar o aplicativo conforme suas funcionalidades.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">8. Alterações e legislação</h2>
            <p>
              Estes termos podem ser atualizados para acompanhar mudanças no produto ou na legislação. Aplicam-se as
              leis da República Federativa do Brasil, preservados os direitos do consumidor e o foro legalmente competente.
              O canal oficial de suporte será informado nesta página e na ficha do aplicativo na Google Play antes da publicação.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
