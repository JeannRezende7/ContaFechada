import { describe, expect, it } from 'vitest';
import { renderToPipeableStream } from 'react-dom/server';
import { Writable } from 'node:stream';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './AppLayout.jsx';

// Página que nunca termina de carregar: reproduz o clique num menu cuja
// tela ainda está baixando. A navegação precisa continuar na tela.
function PaginaCarregando() {
  throw new Promise(() => {});
}

async function renderHtml(element) {
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString();
        callback();
        if (html.includes('Abrindo o capítulo') && html.includes('data-bottom-navigation') && html.includes('Planejar')) resolve(html);
      },
    });
    const { pipe, abort } = renderToPipeableStream(element, {
      onShellReady() { pipe(sink); },
      onError: reject,
    });
    setTimeout(() => { abort(); resolve(html); }, 3000);
  });
}

describe('navegação sem tela branca', () => {
  it('mantém as abas de capítulo visíveis enquanto a página carrega', async () => {
    const html = await renderHtml(
      <MemoryRouter initialEntries={['/lancamentos']}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/lancamentos" element={<PaginaCarregando />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );
    expect(html).not.toContain('data-sidebar');
    expect(html).toContain('data-bottom-navigation');
    expect(html).toContain('Contas');
    expect(html).toContain('Planejar');
    expect(html).toContain('Início');
    expect(html).not.toContain('Categorias');
    expect(html).not.toContain('>Opções<');
    expect(html).toContain('Abrindo o capítulo');
    expect(html).not.toContain('Recolher menu lateral');
  });
});
