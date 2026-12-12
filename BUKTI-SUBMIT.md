# Bukti Submit — Your Session Has Expired: The One-Line Version That Hurts

- Bounty: https://make.fun/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
- Slug: `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`
- Gate: satu baris, maksimum 199 karakter.
- Entry final (72 karakter, persis byte-for-byte):

> Your session expired while paying rent. The late fee still went through.

## Bukti pemilihan entry

- Menang cross-duel 8-0 (round-robin).
- Skor duel 24/25.
- Cek duplikat web exact-phrase: 0 hasil.
- Entry sebelumnya (R2): rank 2224/5390, skor 606.448 — di luar zona
  berbayar (top 5), sehingga entry ini adalah pengganti perbaikan.

## Hasil tes lokal (12 Des 2026, Node v24.22.1)

Metode: `main.ts` disalin ke direktori temp di `/tmp`, path `/output`
diganti direktori temp tersebut, lalu dijalankan dua kali dengan `node`.

- Run 1: `wrote .../out/entry.txt (72 chars)` + entry tercetak persis.
- Run 2: output sama persis dengan run 1.
- `cmp run1 run2` → identik byte-for-byte.
- `cmp run1 expected` → sama persis dengan teks entry final di atas
  (tanpa newline tambahan di akhir; `od -c` berakhir di `.`).
- Ukuran output: 72 byte (run 1, run 2, dan expected).
- SHA-256 output (kedua run + expected, ketiganya sama):
  `648c395624f8ba3b049379d5512c7d237060f9f03a939ee17ebd4e01a8cda2f1`
- Jumlah karakter terverifikasi: 72 (di dalam rentang gate 1–199,
  satu baris, tidak kosong — juga dijaga self-check di `main.ts`
  yang melempar error bila di luar rentang/kosong/multi-baris).
- Grep pola terlarang (`eval`, `fetch`, request http, `require(`,
  `child_process`, `process.env`) di `main.ts`: 0 hasil.
  `eval`/`fetch` juga 0 di seluruh file folder ini. Satu-satunya URL
  adalah tautan bounty di README/BUKTI ini, bukan di kode.
- `main.ts` hanya memakai `node:fs` (`mkdirSync`, `writeFileSync`),
  tanpa API Deno, tanpa dependensi.

## File

- `main.ts` — program entry (tulis `/output/entry.txt`).
- `README.md` — judul, entry, tautan bounty, cara jalan, lisensi.
- `BUKTI-SUBMIT.md` — file ini.
- `LICENSE` — MIT, copyright Junior-Coding-ID.
