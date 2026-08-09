# ECOBURDEN DATA FOUNDATION REPORT
## Laporan Fondasi Data Ketahanan Lingkungan Kota Semarang

### 1. Himpunan Data Terverifikasi (Available Datasets)
- **SIGAB Kota Semarang (Sistem Informasi Genangan dan Banjir)**
  - *Cakupan*: Genangan rob, kedalaman air (cm), durasi tergenang (jam), lokasi rawan di kelurahan pesisir dan dataran rendah.
  - *Sifat*: Spasial level Kelurahan / Titik Lokasi. Terverifikasi oleh Dinas Pekerjaan Umum Kota Semarang.
- **DLH Kota Semarang & Portal Semarang Satu Data (ISPU & Sampah)**
  - *Cakupan*: Indeks Standar Pencemar Udara (PM2.5, PM10, SO2, CO, O3, NO2), volume timbulan sampah harian, cakupan TPA Jatibarang & TPS3R.
  - *Sifat*: Stasiun pemantauan utama (Semarang Tengah, Gayamsari, Tugu) & agregasi tahunan per Kecamatan.
- **BPBD Kota Semarang (SEMARisk & Kelurahan Tangguh Bencana / KTB)**
  - *Cakupan*: Peta bahaya bencana, status aktivasi KTB, ketersediaan jalur evakuasi dan logistik bencana.
  - *Sifat*: Terverifikasi resmi BPBD Kota Semarang level Kelurahan.
- **Dinkes Kota Semarang (Aksesibilitas Fasilitas Kesehatan)**
  - *Cakupan*: Distribusi Puskesmas Pembantu, Puskesmas Rawat Inap, Posyandu, dan cakupan ambulans hebat 112.
  - *Sifat*: Terverifikasi resmi level Kelurahan / Titik Fasilitas.
- **BPS Kota Semarang (Demografi & Kepadatan)**
  - *Cakupan*: Jumlah penduduk, kepadatan jiwa/km², rasio kemiskinan/kelompok rentan (lansia, balita).
  - *Sifat*: Terverifikasi BPS Kota Semarang level Kelurahan/Kecamatan tahunan.
- **BMKG Stasiun Meteorologi Ahmad Yani Semarang**
  - *Cakupan*: Curah hujan bulanan (mm), hari hujan, suhu rata-rata (°C), kelembapan relatif (%).
  - *Sifat*: Terverifikasi BMKG tingkat kota / grid stasiun.

---

### 2. Kesenjangan Data & Data Terbatas (Missing & Weak Datasets)
- **Kualitas Air Mikro Sungai Dalam Kota (Inland River Water Quality)**: Hanya tersedia di muara utama (Banjir Kanal Barat & Timur). *Status: DATA GAP untuk kelurahan non-aliran utama.*
- **Cakupan Ruang Terbuka Hijau (RTH) Mikro Privat**: RTH Publik terdata di Dinas Perkim, namun RTH mikro privat per-RT/RW belum ada sensus real-time. *Status: PARTIAL DATA.*
- **Micro-Climate Heat Island**: Sensor suhu tingkat kelurahan belum menyeluruh, bergantung pada interpolasi BMKG. *Status: WEAK DATA (memerlukan estimasi tingkat ketelitian menengah).*

---

### 3. Matriks Kompatibilitas Spasial dan Temporal
- **Spasial**: Agregasi utama berada di tingkat **Kelurahan** (177 kelurahan di 16 kecamatan Kota Semarang). Variabel tingkat kota dipetakan dengan penyesuaian bobot bukti (*confidence level*).
- **Temporal**: Data dinamis (Banjir/SIGAB & Hujan/BMKG) diperbarui per kejadian/bulanan; data demografi (BPS) dan fasilitas kesehatan (Dinkes) diperbarui tahunan.

---

### 4. Rekomendasi Dataset MVP & Bobot Model
Model ECOBURDEN menggunakan 2 komponen deterministik utama:
1. **Environmental Pressure Index (EPI)** (Bobot default: 0.55):
   - Bahaya Banjir & Rob (SIGAB/BPBD): 35%
   - Curah Hujan Ekstrem (BMKG): 20%
   - Kualitas Udara / ISPU (DLH/KLHK): 20%
   - Beban Sampah & Polusi (DLH): 15%
   - Kepadatan Paparan Penduduk (BPS): 10%
2. **Recovery Capacity Index (RCI)** (Bobot default: 0.45):
   - Akses Fasilitas Kesehatan / Puskesmas (Dinkes): 30%
   - Kesiapsiagaan KTB & BPBD (BPBD SEMARisk): 25%
   - Akses Infrastruktur Layanan Darurat (DPU/Dinkes): 20%
   - Proporsi RTH & Serapan Air (Perkim/DLH): 15%
   - Ketahanan Sosial / Non-Vulnerabilitas (BPS): 10%

---

### 5. Prinsip Kejujuran Bukti (Evidence Integrity)
Setiap nilai dalam ECOBURDEN dilengkapi dengan **Tingkat Kepercayaan (Data Confidence Level)**:
- 🟢 **VERY HIGH / HIGH**: Data primer resmi terbaru level kelurahan (contoh: SIGAB, Puskesmas).
- 🟡 **MEDIUM**: Data gabungan level kecamatan atau agregasi tahunan.
- 🟠 **LOW**: Data interpolasi atau stasiun terbatas.
- 🔴 **INSUFFICIENT / DATA GAP**: Data tidak tersedia secara publik. Ditampilkan sebagai **DATA GAP** tanpa membuat angka palsu.
