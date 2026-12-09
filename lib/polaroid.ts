import { POLAROID_TEMPLATES, type PolaroidTemplateKey } from './anniversary';

export async function downloadPolaroid(
  photos: string[],
  caption: string,
  template: PolaroidTemplateKey,
  slug: string,
  names: string,
) {
  const theme = POLAROID_TEMPLATES[template];
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1442;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas tidak tersedia.');
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, theme.bg);
  gradient.addColorStop(1, theme.end);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 720, 1442);
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 684, 1406);
  ctx.fillStyle = theme.ink;
  ctx.textAlign = 'center';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(`KAPSUL.ID · ${names}`, 360, 38, 624);
  for (let i = 0; i < 3; i++) {
    const x = 48,
      y = 56 + i * 408,
      width = 624,
      height = 380;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - 6, y - 6, width + 12, height + 12);
    if (!photos[i]) {
      ctx.fillStyle = theme.bg;
      ctx.fillRect(x, y, width, height);
      ctx.fillStyle = theme.ink;
      ctx.fillText(`Foto #${i + 1} belum ditambahkan`, 360, y + height / 2);
      continue;
    }
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      const timeout = setTimeout(() => {
        image.src = '';
        reject(new Error('Foto terlalu lama dimuat.'));
      }, 15000);
      image.crossOrigin = 'anonymous';
      image.onload = () => {
        clearTimeout(timeout);
        resolve(image);
      };
      image.onerror = () => {
        clearTimeout(timeout);
        reject(new Error('Foto belum dapat dimuat.'));
      };
      image.src = photos[i];
    });
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    ctx.drawImage(
      img,
      x + (width - img.naturalWidth * scale) / 2,
      y + (height - img.naturalHeight * scale) / 2,
      img.naturalWidth * scale,
      img.naturalHeight * scale,
    );
    ctx.restore();
  }
  ctx.fillStyle = theme.ink;
  ctx.font = 'bold 28px Georgia, serif';
  const lines = caption.match(/.{1,40}(?:\s|$)|.{1,40}/g) || ['Kenangan Spesial'];
  lines.slice(0, 4).forEach((line, idx) => ctx.fillText(line.trim(), 360, 1290 + idx * 30, 624));
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (value) => (value ? resolve(value) : reject(new Error('PNG belum dapat dibuat.'))),
      'image/png',
    ),
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `polaroid-strip-${slug}.png`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
