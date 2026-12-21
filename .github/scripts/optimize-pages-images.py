"""Optimize large embedded still images in selected static pages."""
import base64
import re
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

PAGES = (
    "pmb/pmb-s2-statistika-unpad-2026.html",
    "dokumen-vmts/sosialisasi-vmts-2023.html",
    "dokumen-peo/laporan-peo-kurikulum-obe-2023-evaluasi-2025.html",
    "capacity-building-departemen-statistika-unpad-30-juli-2026.html",
    "dokumen-vmts/sosialisasi-vmts-2025.html",
    "dokumen-vmts/sosialisasi-vmts-2024.html",
    "dokumen-vmts/berita-acara-penyusunan-vmts-2023-2028.html",
    "profil-dosen-statistika-unpad/dokumen-pengajaran/Sains_Data_Inovasi_Regional.html",
    "kegiatan-workshop/berita-workshop-asuransi-gempa.html",
    "kolaborasi-pengajaran/Ekonometrika.html",
    "@OBE 2026/Laporan_Ketepatan_Waktu_Kelulusan_S2_Statistika_2022_2024.html",
    "roadmap-penelitian/roadmap-penelitian-s2-statistika-terapan-2025.html",
    "@OBE 2026/Laporan_Indeks_Prestasi_Lulusan_S2_Statistika_2022_2024.html",
    "@Dokumen S3/Survey Penentuan Visi Misi dan Profil Lulusan.html",
    "berita-kebersamaan-departemen-statistika-unpad-26-agustus-2026.html",
)
IMG = re.compile(rb"<img\b(?:[^'\">]|\"[^\"]*\"|'[^']*')*>", re.I)
SOURCE = re.compile(
    rb"(\s+src\s*=\s*)([\"'])(data:image/(?:png|jpe?g);base64,([A-Za-z0-9+/=\s]+))\2",
    re.I,
)


def optimize_source(match):
    if len(match[4]) < 128_000:
        return match[0]

    raw = base64.b64decode(match[4])
    with Image.open(BytesIO(raw)) as original:
        if getattr(original, "is_animated", False):
            return match[0]
        image = ImageOps.exif_transpose(original)
        lossless = original.format == "PNG"
        mode = "RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB"
        options = {"lossless": lossless, "quality": 88, "method": 4}
        if image.info.get("icc_profile"):
            options["icc_profile"] = image.info["icc_profile"]
        output = BytesIO()
        image.convert(mode).save(output, "WEBP", **options)
        encoded = b"data:image/webp;base64," + base64.b64encode(output.getvalue())

    if len(encoded) >= len(match[3]):
        return match[0]
    return match[1] + match[2] + encoded + match[2]


def optimize_page(page):
    original = page.read_bytes()
    optimized = IMG.sub(lambda tag: SOURCE.sub(optimize_source, tag[0], count=1), original)
    saved = len(original) - len(optimized)
    if saved:
        page.write_bytes(optimized)
    print(f"{page.name}: {len(original)} -> {len(optimized)} bytes")
    return saved


if __name__ == "__main__":
    root = Path(sys.argv[1])
    total = sum(optimize_page(root / name) for name in PAGES)
    print(f"Penghematan HTML sebelum kompresi: {total} byte")
