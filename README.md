# InventarisLab

Aplikasi web pencatatan inventaris dan peminjaman alat laboratorium komputer.

Dibuat sebagai proyek mata kuliah **Cloud Computing** (Bab 3–7): Docker,
volume, network, PostgreSQL, dan Docker Compose.

## Teknologi

- Node.js 20 + Express
- PostgreSQL 16
- Docker + Docker Compose

## Struktur

| Berkas | Fungsi |
|---|---|
| `server.js` | Aplikasi Express, terhubung ke PostgreSQL |
| `package.json` | Dependensi `express` dan `pg` |
| `Dockerfile` | Build image aplikasi |
| `.dockerignore` | Berkas yang tidak ikut build |
| `docker-compose.yml` | Menjalankan app + database |

## Menjalankan

Prasyarat: Docker Desktop sudah terpasang dan berjalan.

```bash
docker compose up -d --build
docker compose ps
```

Buka <http://localhost:8080>.

## Endpoint

| Endpoint | Keterangan |
|---|---|
| `GET /` | Halaman tabel alat |
| `GET /api/alat` | Daftar alat (JSON) |
| `GET /api/kesehatan` | Status layanan + koneksi DB |

Contoh:

```bash
curl http://localhost:8080/api/kesehatan
```

```json
{"layanan":"inventaris-lab","status":"berjalan","basisData":"terhubung"}
```

## Data

Aplikasi otomatis membuat tabel `alat` dan mengisi 8 baris awal.
Data disimpan pada volume `inventaris-db-data`, sehingga tetap ada
meskipun container dihapus dengan `docker compose down`.

## Image Docker

```bash
docker pull fauzanhk/inventaris-lab:1.0
```

<https://hub.docker.com/r/fauzanhk/inventaris-lab>

## Menghentikan

```bash
docker compose down      # container dihapus, data aman
docker compose down -v   # hapus data juga
```

## Catatan

- Port host 8080 harus kosong.
- Kata sandi DB default `latihan-ganti-123` (latihan saja).
- Aplikasi belum memakai autentikasi.
