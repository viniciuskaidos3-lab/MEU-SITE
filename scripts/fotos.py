"""Gera as versões otimizadas (WebP) das fotos do site.

Uso: python3 scripts/fotos.py
Lê cada foto original de fotos/*.jpg e grava public/img/web/<nome>-<largura>.webp
nas larguras de WIDTHS (sem passar da largura original). Rode de novo sempre
que trocar ou adicionar uma foto em fotos/. Precisa do Pillow.
"""
from pathlib import Path
from PIL import Image, ImageOps

WIDTHS = (480, 800, 1200, 1600)  # manter igual a WIDTHS em src/lib/photo.ts
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'fotos'
OUT = ROOT / 'public' / 'img' / 'web'


def main() -> None:
    OUT.mkdir(exist_ok=True)
    expected = set()
    for source in sorted(SRC.glob('*.jpg')):
        with Image.open(source) as opened:
            image = ImageOps.exif_transpose(opened).convert('RGB')
        for width in WIDTHS:
            target = OUT / f'{source.stem}-{width}.webp'
            expected.add(target.name)
            size = (min(width, image.width), round(image.height * min(width, image.width) / image.width))
            image.resize(size, Image.LANCZOS).save(target, 'WEBP', quality=80, method=6)
    for stale in OUT.glob('*.webp'):
        if stale.name not in expected:
            stale.unlink()
    print(f'{len(expected)} arquivos em {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
