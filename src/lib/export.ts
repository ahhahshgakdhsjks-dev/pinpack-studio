import type { Pack } from './types';

function csvCell(s: string): string {
  return `"${s.replace(/"/g, '""')}"`;
}

export function packToCsv(pack: Pack): string {
  const header = 'Slot,Title,Description,Hashtags,Image File,Board Name';
  const rows = pack.pins.map((p) =>
    [
      String(p.slot),
      csvCell(p.title),
      csvCell(p.description),
      csvCell(p.hashtags.join(' ')),
      `${p.slot}.png`,
      csvCell(pack.boardName),
    ].join(','),
  );
  return [header, ...rows].join('\n');
}

export function packToText(pack: Pack): string {
  const lines = [
    `PinPack Studio — ${pack.boardName}`,
    `Keyword: ${pack.keyword}`,
    `Board: ${pack.boardDescription}`,
    '',
    ...pack.pins.flatMap((p) => [
      `Pin ${p.slot}: ${p.title}`,
      p.description,
      p.hashtags.join(' '),
      `Image: ${p.slot}.png`,
      '',
    ]),
    'Affiliate disclosure: links in these pins may earn a commission. #ad #affiliate',
  ];
  return lines.join('\n');
}

export function download(filename: string, text: string, mime = 'text/csv'): void {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
