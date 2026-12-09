export const PHOTO_LIMIT = 5 * 1024 * 1024;

export async function compressPhoto(file: File): Promise<File> {
  if (!['image/png', 'image/jpeg'].includes(file.type) || file.size === 0) {
    throw new Error('Pilih foto PNG/JPEG yang valid.');
  }
  if (file.size <= PHOTO_LIMIT) return file;

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      throw new Error('Foto belum dapat dibaca. Pilih kembali file fotonya.');
    }
    const canvas = document.createElement('canvas');
    let scale = Math.min(1, 2560 / Math.max(image.naturalWidth, image.naturalHeight));
    for (let attempt = 0; attempt < 6; attempt++) {
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Kompresi foto tidak tersedia pada perangkat ini.');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (result) => (result ? resolve(result) : reject(new Error('Foto belum dapat dikompres.'))),
          'image/jpeg',
          Math.max(0.5, 0.88 - attempt * 0.08),
        );
      });
      if (blob.size < PHOTO_LIMIT) {
        return new File([blob], `${file.name.replace(/\.[^.]+$/, '')}.jpg`, {
          type: 'image/jpeg',
          lastModified: file.lastModified,
        });
      }
      scale *= 0.8;
    }
    throw new Error('Foto belum dapat diperkecil di bawah 5 MB. Coba foto lain.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
