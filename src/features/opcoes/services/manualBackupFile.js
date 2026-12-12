import { Capacitor } from '@capacitor/core';

// Arquivo de backup manual: compartilhar/salvar fora do app, sem nuvem automática.

export function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * On Android the backup must leave the app, otherwise uninstalling or losing
 * the phone also loses the only copy. The native share sheet lets the user
 * choose Drive, e-mail, another device or any installed file provider.
 */
export async function saveAndShareBackup(filename, data) {
  const contents = JSON.stringify(data, null, 2);

  if (Capacitor.isNativePlatform()) {
    const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([
      import('@capacitor/filesystem'),
      import('@capacitor/share'),
    ]);
    const saved = await Filesystem.writeFile({
      path: filename,
      data: contents,
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
      recursive: true,
    });
    await Share.share({
      title: 'Salvar backup do Livro de Contas',
      text: 'Guarde este arquivo fora do aplicativo para poder restaurar seus dados no futuro.',
      files: [saved.uri],
      dialogTitle: 'Salvar backup em outro local',
    });
    return;
  }

  const file = new File([contents], filename, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({
      title: 'Salvar backup do Livro de Contas',
      text: 'Guarde este arquivo em um local seguro.',
      files: [file],
    });
    return;
  }
  downloadJson(filename, data);
}
