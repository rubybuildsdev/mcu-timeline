#!/usr/bin/env python3
"""Buat paket ZIP source Ruang 3D Recap Doomsday.

Mengumpulkan source frontend (React + Three.js), backend/actions, data
recap, poster dan foto karakter, lalu menimpanya dengan berkas overlay di
export/ (package.json bersih versi npm publik, stub lokal SDK, server
lokal). Tanpa node_modules, tanpa database progres, tanpa berkas audit,
tanpa rahasia/kredensial.

Hasil ditulis ke client/src/assets/ruang-3d-recap-doomsday-source.zip
(yang diunduh tombol "Unduh ZIP Source" di dalam ruang). Beri argumen
--out PATH untuk salinan tambahan, misalnya file deliverable di workspace.

Di dalam paket, file ZIP tertanam itu diganti placeholder kecil: ZIP tidak
bisa berisi dirinya sendiri secara persis, dan placeholder membuat build
lokal dari hasil ekstrak tetap jalan.
"""

import argparse
import hashlib
import io
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ZIP_NAME = "ruang-3d-recap-doomsday-source.zip"
ZIP_ASSET_REL = f"client/src/assets/{ZIP_NAME}"
PREFIX = "ruang-3d-recap-doomsday"
FIXED_DATE = (2026, 12, 17, 0, 0, 0)

# Berkas/folder source yang masuk paket, relatif ke root proyek.
INCLUDE_FILES = ["README.md", "space.json", "tsconfig.base.json", "icon.webp"]
INCLUDE_DIRS = ["client/src", "server/src", "drizzle", "export"]
INCLUDE_EXTRA = [
    "client/build.mjs",
    "client/index.html",
    "client/tsconfig.json",
    "server/tsconfig.json",
    "scripts/buat-zip-source.py",
]

EXCLUDE_PARTS = {"node_modules", "dist", "dist-cvm", "__pycache__"}
EXCLUDE_SUFFIXES = (".tsbuildinfo", ".pyc")

# Overlay export/: sumber -> tujuan di dalam paket.
OVERLAY_FILES = {
    "export/package.json": "package.json",
    "export/bunfig.toml": "bunfig.toml",
    "export/.gitignore": ".gitignore",
}
OVERLAY_DIRS = {
    "export/vendor": "vendor",
    "export/scripts": "scripts",
}

# Pola yang tidak boleh ikut terkirim: path mesin lokal dan kredensial.
# Dibangun dari potongan supaya berkas script ini sendiri tidak memicunya.
FORBIDDEN = [
    re.compile("file:" + "/" + "home" + "/"),
    re.compile("file:" + "/" + "opt" + "/"),
    re.compile(r"(?i)(api[_-]?key|secret|password|passwd|bearer)\s*[:=]\s*['\"][^'\"]{8,}"),
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
]
TEXT_SUFFIXES = {".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".css", ".html", ".toml", ".sql", ".py", ".txt", ""}


def placeholder_zip() -> bytes:
    note = (
        "Ini placeholder kecil, bukan paket lengkapnya.\n\n"
        "File ZIP tertanam di client/src/assets/ sengaja dikecilkan di dalam\n"
        "paket source, karena ZIP tidak bisa berisi dirinya sendiri secara\n"
        "persis. Paket lengkapnya adalah file ZIP yang kamu ekstrak untuk\n"
        "mendapatkan source ini. Untuk membuat ulang paket lengkap dari\n"
        "source, jalankan: bun run zip\n"
    )
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        info = zipfile.ZipInfo("BACA-DULU.txt", FIXED_DATE)
        info.external_attr = 0o644 << 16
        zf.writestr(info, note)
    return buf.getvalue()


def collect() -> dict[str, bytes]:
    entries: dict[str, bytes] = {}

    def add(rel: str, data: bytes) -> None:
        if rel in entries and entries[rel] != data:
            raise SystemExit(f"Konflik isi untuk {rel}")
        entries[rel] = data

    def add_file(path: Path, rel: str) -> None:
        if any(part in EXCLUDE_PARTS for part in Path(rel).parts):
            return
        if rel.endswith(EXCLUDE_SUFFIXES):
            return
        if rel == ZIP_ASSET_REL:
            add(rel, placeholder_zip())
            return
        add(rel, path.read_bytes())

    for rel in INCLUDE_FILES + INCLUDE_EXTRA:
        path = ROOT / rel
        if not path.is_file():
            raise SystemExit(f"Berkas wajib tidak ditemukan: {rel}")
        add_file(path, rel)

    for rel_dir in INCLUDE_DIRS:
        base = ROOT / rel_dir
        if not base.is_dir():
            raise SystemExit(f"Folder wajib tidak ditemukan: {rel_dir}")
        for path in sorted(base.rglob("*")):
            if path.is_file():
                add_file(path, path.relative_to(ROOT).as_posix())

    # Selalu sertakan placeholder ZIP tertanam, juga saat file asetnya
    # belum ada (pembuatan pertama) supaya hasil ekstrak tetap bisa dibuild.
    entries[ZIP_ASSET_REL] = placeholder_zip()

    for src, dst in OVERLAY_FILES.items():
        path = ROOT / src
        if not path.is_file():
            raise SystemExit(f"Berkas overlay tidak ditemukan: {src}")
        entries[dst] = path.read_bytes()

    for src_dir, dst_dir in OVERLAY_DIRS.items():
        base = ROOT / src_dir
        for path in sorted(base.rglob("*")):
            if path.is_file():
                rel = f"{dst_dir}/{path.relative_to(base).as_posix()}"
                entries[rel] = path.read_bytes()

    return entries


def scan(entries: dict[str, bytes]) -> None:
    problems = []
    for rel, data in sorted(entries.items()):
        if Path(rel).suffix not in TEXT_SUFFIXES:
            continue
        if rel == ZIP_ASSET_REL:
            continue
        text = data.decode("utf-8", errors="ignore")
        for pattern in FORBIDDEN:
            if pattern.search(text):
                problems.append(f"{rel}: cocok pola terlarang {pattern.pattern!r}")
    if problems:
        raise SystemExit("Pemindaian keamanan gagal:\n" + "\n".join(problems))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", help="Path salinan ZIP tambahan (deliverable).")
    args = parser.parse_args()

    entries = collect()
    scan(entries)

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel in sorted(entries):
            info = zipfile.ZipInfo(f"{PREFIX}/{rel}", FIXED_DATE)
            info.external_attr = 0o644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            zf.writestr(info, entries[rel])
    payload = buf.getvalue()

    asset_path = ROOT / ZIP_ASSET_REL
    asset_path.parent.mkdir(parents=True, exist_ok=True)
    asset_path.write_bytes(payload)
    print(f"ZIP aset  : {asset_path} ({len(payload)} byte)")

    if args.out:
        out_path = Path(args.out).expanduser()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(payload)
        print(f"ZIP salinan: {out_path} ({len(payload)} byte)")

    webp = sum(1 for rel in entries if rel.endswith(".webp"))
    print(f"Isi       : {len(entries)} berkas ({webp} gambar .webp)")
    print(f"Ukuran    : {len(payload) / 1024 / 1024:.2f} MB")
    print(f"SHA-256   : {hashlib.sha256(payload).hexdigest()}")


if __name__ == "__main__":
    sys.exit(main())
