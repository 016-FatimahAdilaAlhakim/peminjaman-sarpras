# Project ujikom Sistem Peminjaman Sarana prasarana Sekolah

## Fitur Utama

* **Admin:** Login, CRUD Prasarana, Approval Peminjaman, History, CRUD User & Pengumuman.
* **User:** Login, Katalog Prasarana, Pengajuan/Pembatalan Pinjaman, History Pribadi, Baca Pengumuman.

## Tech Stack

* **Frontend:** React JS & Tailwind CSS
* **Backend:** Express JS (Node.js)
* **Database:** MySQL
* **HTTP Client:** Axios (GET, POST, PUT, DELETE)

---

## Penjelasan Teknis

### **1. Alur Data**

`Frontend (React)` mengirim request via `Axios` → `Backend (Express)` memproses logika & query → `Database (MySQL)` menyimpan/menyajikan data.

### **2. Implementasi CRUD**

* **GET:** Mengambil data (Daftar prasarana & riwayat).
* **POST:** Menambah data (Input peminjaman & user baru).
* **PUT:** Update data (Ubah status approval & edit prasarana).
* **DELETE:** Menghapus data (Hapus pengumuman & user).

### **3. UX & Handling**

* **Loading State:** Menggunakan state `isLoading` untuk menampilkan indikator loading saat proses API berlangsung.
* **Error Handling:** Menggunakan blok `try-catch` pada Axios untuk menangkap respon error dan menampilkannya via alert/toast.


## Cara Menjalankan

1. **Database:** Import file `.sql` ke MySQL.
2. **Backend:** `cd backend` -> `npm install` -> `npm run dec`.
3. **Frontend:** `cd frontend` -> `npm install` -> `npm run dev`.


** Author: Fatimah Adila Al hakim
