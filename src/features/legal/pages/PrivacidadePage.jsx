import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandIcon from '../../../components/ui/BrandIcon.jsx';

/**
 * Texto alinhado ao produto simplificado: sem login, sem nuvem, sem anúncios
 * e com backup manual por arquivo. Ainda requer revisão jurídica/LGPD e
 * canal oficial de contato antes do lançamento público.
 */
export default function PrivacidadePage() {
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
            Política de Privacidade — Livro de Contas
          </h1>
        </div>

        <div className="flex flex-col gap-5 text-sm text-ink-700 dark:text-ink-100 leading-relaxed">
          <p className="text-xs text-ink-300 italic">
            Última atualização: 12/12/2026.
          </p>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">1. Dados no seu aparelho</h2>
            <p>
              As contas, receitas, categorias, contas repetidas e planejamentos que você anota ficam guardados
              localmente neste aparelho. O Livro de Contas simplificado não pede login, não cria conta e não envia
              esses dados automaticamente para a nuvem.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">2. Backup manual</h2>
            <p>
              Em Opções, você pode salvar um arquivo de backup e escolher onde guardá-lo, por exemplo em um serviço
              de arquivos ou e-mail de sua escolha. Esse compartilhamento acontece somente quando você confirma.
              Ao restaurar, o arquivo escolhido substitui os dados atuais do aparelho após sua confirmação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">3. Funcionamento offline</h2>
            <p>
              O aplicativo funciona sem internet para consultar e editar suas anotações. Antes de limpar os dados,
              desinstalar ou trocar de aparelho, salve um backup fora do celular. Sem esse arquivo, dados mantidos
              somente no aparelho podem não ser recuperados.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">4. Anúncios e rastreamento</h2>
            <p>
              Esta versão simplificada não exibe anúncios nem usa suas anotações financeiras para publicidade.
              Também não é necessário criar conta para usar as funções principais.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">5. Controle dos seus dados</h2>
            <p>Direto no aplicativo, em Opções, você pode:</p>
            <ul className="list-disc pl-5 mt-1.5 flex flex-col gap-1">
              <li>Salvar uma cópia dos seus dados em arquivo.</li>
              <li>Restaurar uma cópia salva anteriormente.</li>
              <li>Apagar os dados guardados neste aparelho.</li>
            </ul>
            <p className="mt-1.5">
              Apagar os dados do aparelho não apaga arquivos de backup que você tenha salvo em outro lugar.
              O canal oficial para outras solicitações será informado nesta política e na ficha da Google Play antes
              da publicação.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-semibold text-ink-900 dark:text-ink-50 mb-1.5">6. Alterações</h2>
            <p>Podemos atualizar esta política conforme o produto evolui. Mudanças relevantes serão comunicadas pelos meios disponíveis.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
