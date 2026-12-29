
const STORAGE_KEY_TASKS = "taskcampus_tasks_v7";
const STORAGE_KEY_HISTORY = "taskcampus_history_v7";
const STORAGE_KEY_PROFILE = "taskcampus_profile_v7";
const STORAGE_KEY_GROUP = "taskcampus_group_v7";

const daftarMatkul = [
    "Kewirausahaan I",
    "Pengantar Organisasi Komputer",
    "Pemrograman Basis Data",
    "Kompleksitas Algoritma",
    "Pemrograman Berorientasi Objek",
    "Matematika Diskrit",
    "Bahasa Inggris I"
];

function buatDataDefault() {
    const materi = {
        "Kewirausahaan I": [
            "P1 - Konsep dan Prinsip Dasar Kewirausahaan",
            "P2 - Pengembangan dan Pemilihan Ide Usaha",
            "P3 - Analisis Peluang Usaha Menggunakan 5W+1H dan SWOT",
            "P4 - Perencanaan SDM, Struktur Organisasi, dan Legalitas Usaha",
            "P5 - Perencanaan Operasional dan Strategi Pemasaran Usaha",
            "P6 - Perencanaan Keuangan dan Analisis Kelayakan Usaha",
            "P7 - Manajemen Risiko Usaha dan Pengambilan Keputusan Keuangan",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Business Model Canvas",
            "P10 - Peluang dan Tantangan Wirausaha di Era Teknologi Informasi",
            "P11 - Etika Bisnis dan Good Corporate Governance",
            "P12 - Penyusunan Proposal Usaha PKM-K",
            "P13 - Presentasi dan Diskusi Proposal Usaha PKM-K (Tahap I)"
        ],
        "Pengantar Organisasi Komputer": [
            "P1 - Arsitektur dan Organisasi Komputer",
            "P2 - Sejarah Evolusi Komputer",
            "P3 - Struktur Interkoneksi Komputer",
            "P4 - Memori Komputer",
            "P5 - Memori Eksternal",
            "P6 - Sistem Bilangan",
            "P7 - Aritmetika Biner",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Set Instruksi pada CPU",
            "P10 - Cara Kerja Modul I/O",
            "P11 - Cara Kerja Pipelining pada Prosesor",
            "P12 - Cara Kerja dan Fungsi Cache Memory",
            "P13 - Parallel Computing"
        ],
        "Pemrograman Basis Data": [
            "P1 - Konsep Koneksi Database",
            "P2 - Koneksi dan API",
            "P3 - Koneksi Database",
            "P4 - CRUD Database",
            "P5 - Parameterisasi Query",
            "P6 - Manajemen Transaksi dan Error",
            "P7 - Antarmuka CRUD",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Validasi Antarmuka CRUD",
            "P10 - Pengujian Aplikasi Database",
            "P11 - Menyusun Dokumentasi Teknis",
            "P12 - Kolaborasi Tim",
            "P13 - Penyusunan Laporan"
        ],
        "Kompleksitas Algoritma": [
            "P1 - Pengantar Algoritma",
            "P2 - Analisis Kompleksitas Waktu",
            "P3 - Analisis Kompleksitas Ruang",
            "P4 - Kasus Analisis & Pengurutan Kuadratik",
            "P5 - Divide and Conquer",
            "P6 - Pemilihan Algoritma",
            "P7 - Analisis Masalah NP-Complete",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Algoritma Efisien",
            "P10 - Algoritma Rekursif dan Algoritma Greedy",
            "P11 - Algoritma Greedy dan Dynamic Programming",
            "P12 - Pemilihan Teknik AI",
            "P13 - Penggunaan Alat Bantu dalam Analisis Algoritma"
        ],
        "Pemrograman Berorientasi Objek": [
            "P1 - Pengenalan Java",
            "P2 - Aktivitas Dasar Pemrograman Java",
            "P3 - Operator Java",
            "P4 - Operator Kondisi",
            "P5 - Perulangan pada Java",
            "P6 - Array",
            "P7 - Class dan Object",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Constructor, Inheritance, dan Polymorphism",
            "P10 - Enkapsulasi",
            "P11 - Package dan Interface",
            "P12 - Eksepsi",
            "P13 - Java NetBeans"
        ],
        "Matematika Diskrit": [
            "P1 - Ruang Lingkup Matematika Diskrit",
            "P2 - Logika Proposisional",
            "P3 - Kuantor Universal dan Eksistensial",
            "P4 - Himpunan",
            "P5 - Relasi dan Fungsi",
            "P6 - Metode Pembuktian Langsung dan Induksi Matematika",
            "P7 - Kombinatorial",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Permutasi dan Kombinasi",
            "P10 - Terminologi Graf",
            "P11 - Prinsip Pigeonhole",
            "P12 - Graf dan Lintasan Hamiltonian",
            "P13 - Pohon dan Spanning Tree"
        ],
        "Bahasa Inggris I": [
            "P1 - Tense: Present Tense",
            "P2 - The Past Tense",
            "P3 - The Future Tense",
            "P4 - The Present Perfect Tense vs The Simple Past Tense",
            "P5 - Passive and Active Voice",
            "P6 - Auxiliary Verb",
            "P7 - Review Materi (Grammar)",
            "P8 - UTS (Ujian Tengah Semester)",
            "P9 - Reported Speech",
            "P10 - Gerund and Infinitives",
            "P11 - The Usage of Nouns, Pronouns, and Possessive Pronouns",
            "P12 - Articles and Countable/Uncountable Nouns",
            "P13 - Determiners and Pronouns"
        ]
    };

    const hasil = [];
    let id = 1;
    const baseDate = new Date("2026-09-14");

    Object.entries(materi).forEach(([matkul, listTugas]) => {
        listTugas.forEach((nama, idx) => {
            const d = new Date(baseDate);
            d.setDate(d.getDate() + idx * 7);
            const tgl = d.toISOString().split("T")[0];
            const prioritas = idx >= 9 ? 1 : idx >= 5 ? 2 : 3;
            const selesai = idx < 8;
            hasil.push({ id: id++, nama, matkul, deadline: tgl, prioritas, selesai });
        });
    });

    return hasil;
}

const defaultProfil = { nama: "Bintang", role: "Mahasiswa Teknik Informatika" };
const defaultKelompok = [{ id: 1, nama: "Bintang", nim: "251051" }];

let profil = JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE)) || defaultProfil;
let kelompok = JSON.parse(localStorage.getItem(STORAGE_KEY_GROUP)) || defaultKelompok;
let daftarTugas = JSON.parse(localStorage.getItem(STORAGE_KEY_TASKS)) || buatDataDefault();
let dataAsli = [...daftarTugas];
let dataTampil = [...daftarTugas];
let riwayatUji = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY)) || [];

let currentPage = 1;
const itemsPerPage = 10;

let barChartDash = null;
let donutChartDash = null;
let donutChartMatkul = null;
let chartSortBench = null;
let chartSearchBench = null;

function simpanSemua() {
    localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(daftarTugas));
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(riwayatUji));
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profil));
    localStorage.setItem(STORAGE_KEY_GROUP, JSON.stringify(kelompok));
}

function terapkanProfil() {
    const inisial = profil.nama.trim().charAt(0).toUpperCase() || "B";
    document.getElementById("userAvatar").textContent = inisial;
    document.getElementById("sidebarUserName").textContent = profil.nama;
    document.getElementById("sidebarUserRole").textContent = profil.role;
    document.getElementById("sidebarSubtitle").textContent = profil.role;
    document.getElementById("bannerUserName").textContent = profil.nama;
    document.getElementById("inputNamaProfil").value = profil.nama;
    document.getElementById("inputRoleProfil").value = profil.role;
}

function simpanProfil(event) {
    event.preventDefault();
    profil.nama = document.getElementById("inputNamaProfil").value.trim() || "Bintang";
    profil.role = document.getElementById("inputRoleProfil").value.trim() || "Mahasiswa Teknik Informatika";
    simpanSemua();
    terapkanProfil();
    alert("Profil berhasil diperbarui!");
}

function renderKelompok() {
    const container = document.getElementById("listKelompok");
    if (kelompok.length === 0) {
        container.innerHTML = `<p class="subtitle">Belum ada anggota kelompok.</p>`;
        return;
    }
    container.innerHTML = kelompok.map(a => `
        <div class="dev-card">
            <div>
                <strong>${a.nama}</strong>
                <small>NIM: ${a.nim}</small>
            </div>
            <button type="button" class="btn-delete" onclick="hapusAnggota(${a.id})">Hapus</button>
        </div>
    `).join('');
}

function tambahAnggota(event) {
    event.preventDefault();
    const nama = document.getElementById("inputNamaAnggota").value.trim();
    const nim = document.getElementById("inputNimAnggota").value.trim();
    kelompok.push({ id: Date.now(), nama, nim });
    simpanSemua();
    document.getElementById("inputNamaAnggota").value = "";
    document.getElementById("inputNimAnggota").value = "";
    renderKelompok();
}

function hapusAnggota(id) {
    kelompok = kelompok.filter(a => a.id !== id);
    simpanSemua();
    renderKelompok();
}

function formatTanggal(tanggalStr) {
    return new Date(tanggalStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function bukaHalaman(nama) {
    document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));

    document.getElementById(`view-${nama}`).classList.add('active');
    const activeBtn = document.querySelector(`.menu-item[data-page="${nama}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    const titleMap = {
        dashboard: ["Dashboard", "Ringkasan tugas & performa algoritma"],
        tugas: ["Daftar Tugas", "Kelola tugas menggunakan Bubble Sort & Binary Search"],
        matkul: ["Mata Kuliah", "Statistik progres 7 mata kuliah Semester 3"],
        laporan: ["Laporan Tugas", "Pengujian Bubble Sort & Binary Search (50 – 5.000 data)"],
        pengaturan: ["Tentang Kami", "Tentang TaskCampus, Kelompok 3, profil, dan manajemen data"]
    };

    document.getElementById("pageTitle").textContent = titleMap[nama][0];
    document.getElementById("pageSubtitle").textContent = titleMap[nama][1];

    if (nama === 'matkul') renderHalamanMatkul();
}

function ujiCepat5000() {
    bukaHalaman('laporan');
    document.getElementById("jumlahDataUji").value = 5000;
    jalankanPengujian();
}

function updateDashboard() {
    const total = daftarTugas.length;
    const tinggi = daftarTugas.filter(t => t.prioritas === 1).length;
    const sedang = daftarTugas.filter(t => t.prioritas === 2).length;
    const rendah = daftarTugas.filter(t => t.prioritas === 3).length;
    const selesai = daftarTugas.filter(t => t.selesai).length;
    const belum = total - selesai;

    document.getElementById("statTotal").textContent = total;
    document.getElementById("bannerTotalTugas").textContent = belum;
    document.getElementById("statTinggi").textContent = tinggi;
    document.getElementById("statSedang").textContent = sedang;
    document.getElementById("statRendah").textContent = rendah;

    const preview = daftarTugas.filter(t => !t.selesai).sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 5);
    const badgeMap = {
        1: `<span class="badge badge-high">Tinggi</span>`,
        2: `<span class="badge badge-medium">Sedang</span>`,
        3: `<span class="badge badge-low">Rendah</span>`
    };
    document.getElementById("tabelPreview").innerHTML = preview.map(t => `
        <tr>
            <td>#${t.id}</td>
            <td class="task-name">${t.nama}</td>
            <td class="course-text">${t.matkul}</td>
            <td>${formatTanggal(t.deadline)}</td>
            <td>${badgeMap[t.prioritas]}</td>
        </tr>
    `).join('') || `<tr><td colspan="5" class="empty-state">Semua tugas sudah selesai.</td></tr>`;

    if (typeof Chart === "undefined") return;

    const ctxBar = document.getElementById('barChartDashboard').getContext('2d');
    if (barChartDash) barChartDash.destroy();
    barChartDash = new Chart(ctxBar, {
        type: 'bar',
        data: {
            labels: ['Prioritas Tinggi', 'Prioritas Sedang', 'Prioritas Rendah'],
            datasets: [{ data: [tinggi, sedang, rendah], backgroundColor: ['#ef4444', '#f59e0b', '#10b981'], borderRadius: 10, barThickness: 42 }]
        },
        options: { animation: false, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    const ctxDonut = document.getElementById('donutChartDashboard').getContext('2d');
    if (donutChartDash) donutChartDash.destroy();
    donutChartDash = new Chart(ctxDonut, {
        type: 'doughnut',
        data: {
            labels: ['Selesai', 'Belum Selesai'],
            datasets: [{ data: [selesai, belum], backgroundColor: ['#6366f1', '#e5e7eb'], borderWidth: 0 }]
        },
        options: { animation: false, responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { position: 'bottom' } } }
    });
}

function renderHalamanMatkul() {
    const counts = daftarMatkul.map(mk => daftarTugas.filter(t => t.matkul === mk).length);
    document.getElementById("listProgresMatkul").innerHTML = daftarMatkul.map(mk => {
        const tasks = daftarTugas.filter(t => t.matkul === mk);
        const total = tasks.length;
        const done = tasks.filter(t => t.selesai).length;
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        return `
            <div class="progress-item">
                <div class="progress-meta">
                    <strong>${mk}</strong>
                    <span>${done}/${total} selesai (${pct}%)</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width:${pct}%"></div>
                </div>
            </div>
        `;
    }).join('');

    if (typeof Chart === "undefined") return;
    const ctx = document.getElementById('donutChartMatkul').getContext('2d');
    if (donutChartMatkul) donutChartMatkul.destroy();
    donutChartMatkul = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: daftarMatkul,
            datasets: [{ data: counts, backgroundColor: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#fb923c'], borderWidth: 0 }]
        },
        options: { animation: false, responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } } }
    });
}

function updateStatus(pesan) {
    document.getElementById("infoAlgoritma").innerHTML = pesan;
}

function tampilkanData(data) {
    dataTampil = data;
    updateDashboard();

    const tbody = document.getElementById("tabelTugas");
    const totalItems = data.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = data.slice(start, end);

    if (totalItems === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Tidak ada tugas ditemukan.</td></tr>`;
        document.getElementById("paginationBar").innerHTML = "";
        return;
    }

    const badgeMap = {
        1: `<span class="badge badge-high">Tinggi</span>`,
        2: `<span class="badge badge-medium">Sedang</span>`,
        3: `<span class="badge badge-low">Rendah</span>`
    };

    tbody.innerHTML = pageData.map(tugas => `
        <tr>
            <td><strong>#${tugas.id}</strong></td>
            <td class="task-name">${tugas.nama}</td>
            <td class="course-text">${tugas.matkul}</td>
            <td>${formatTanggal(tugas.deadline)}</td>
            <td>${badgeMap[tugas.prioritas]}</td>
            <td>
                <button type="button" class="btn-status ${tugas.selesai ? 'done' : ''}" onclick="toggleSelesai(${tugas.id})">
                    ${tugas.selesai ? '✓ Selesai' : 'Proses'}
                </button>
            </td>
            <td class="text-right">
                <button type="button" class="btn-delete" onclick="hapusTugas(${tugas.id})">Hapus</button>
            </td>
        </tr>
    `).join('');

    let btns = `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="pindahHalaman(${currentPage - 1})">« Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
        btns += `<button class="page-btn ${p === currentPage ? 'active' : ''}" onclick="pindahHalaman(${p})">${p}</button>`;
    }
    btns += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="pindahHalaman(${currentPage + 1})">Next »</button>`;

    document.getElementById("paginationBar").innerHTML = `
        <span>Menampilkan ${start + 1}-${Math.min(end, totalItems)} dari ${totalItems} tugas</span>
        <div class="page-btns">${btns}</div>
    `;
}

function pindahHalaman(p) {
    currentPage = p;
    tampilkanData(dataTampil);
}

function toggleSelesai(id) {
    const idx = daftarTugas.findIndex(t => t.id === id);
    if (idx !== -1) {
        daftarTugas[idx].selesai = !daftarTugas[idx].selesai;
        simpanSemua();
        tampilkanData(dataTampil);
    }
}

function tambahTugas(event) {
    event.preventDefault();
    const nama = document.getElementById("namaTugas").value.trim();
    const matkul = document.getElementById("mataKuliah").value;
    const deadline = document.getElementById("deadline").value;
    const prioritas = parseInt(document.getElementById("prioritas").value);
    const nextId = daftarTugas.length > 0 ? Math.max(...daftarTugas.map(t => t.id)) + 1 : 1;

    daftarTugas.push({ id: nextId, nama, matkul, deadline, prioritas, selesai: false });
    dataAsli = [...daftarTugas];
    simpanSemua();

    document.getElementById("formTugas").reset();
    currentPage = 1;
    tampilkanData(daftarTugas);
    updateStatus(`Tugas <strong>#${nextId} - "${nama}"</strong> berhasil ditambahkan.`);
}

function hapusTugas(id) {
    daftarTugas = daftarTugas.filter(t => t.id !== id);
    dataAsli = [...daftarTugas];
    simpanSemua();
    tampilkanData(daftarTugas);
    updateStatus(`Tugas #${id} telah dihapus.`);
}

function resetData() {
    document.getElementById("inputCari").value = "";
    daftarTugas = [...dataAsli];
    currentPage = 1;
    tampilkanData(daftarTugas);
    updateStatus("Daftar tugas dikembalikan ke urutan awal.");
}

function resetTotalAplikasi() {
    if (!confirm("Yakin ingin mereset seluruh tugas ke default (91 data) dan menghapus riwayat pengujian?")) return;
    daftarTugas = buatDataDefault();
    dataAsli = [...daftarTugas];
    riwayatUji = [];
    simpanSemua();
    currentPage = 1;
    tampilkanData(daftarTugas);
    renderRiwayatUji();
    renderGrafikUji();
    alert("Data berhasil direset.");
}

// ==========================================
// 1. BUBBLE SORT & BINARY SEARCH (TAB TUGAS)
// ==========================================
function urutkanBubbleSort() {
    const mode = document.getElementById("pilihSort").value;
    const arr = [...daftarTugas];
    let banding = 0, tukar = 0;
    const t0 = performance.now();

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            banding++;
            let swapNeeded = false;
            if (mode === "id-asc") swapNeeded = arr[j].id > arr[j + 1].id;
            else if (mode === "id-desc") swapNeeded = arr[j].id < arr[j + 1].id;
            else if (mode === "deadline-asc") swapNeeded = arr[j].deadline > arr[j + 1].deadline;
            else if (mode === "prioritas-asc") swapNeeded = arr[j].prioritas > arr[j + 1].prioritas;

            if (swapNeeded) {
                let tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                tukar++;
            }
        }
    }

    const durasi = performance.now() - t0;
    daftarTugas = arr;
    currentPage = 1;
    tampilkanData(daftarTugas);

    const jmlSelesai = daftarTugas.filter(t => t.selesai).length;
    const jmlProses = daftarTugas.length - jmlSelesai;
    const labelMode = {
        "id-asc": "ID Menaik",
        "id-desc": "ID Menurun",
        "deadline-asc": "Deadline Terdekat",
        "prioritas-asc": "Prioritas Tertinggi"
    }[mode];

    updateStatus(`<strong>Bubble Sort (${labelMode}):</strong> Selesai dalam ${durasi.toFixed(3)} ms • ${banding.toLocaleString('id-ID')} perbandingan • ${tukar.toLocaleString('id-ID')} pertukaran. (${jmlSelesai} Selesai, ${jmlProses} Proses)`);

    riwayatUji.unshift({
        sumber: "Daftar Tugas (Asli)",
        algoritma: `Bubble Sort (${labelMode})`,
        n: daftarTugas.length,
        bTime: durasi.toFixed(3),
        bBanding: banding,
        bTukar: tukar,
        binTime: "-",
        binStep: "-",
        hasilDetail: `${jmlSelesai} tugas Selesai, ${jmlProses} tugas Proses (7 Mata Kuliah)`
    });
    simpanSemua();
    renderRiwayatUji();
    renderGrafikUji();
}

function ubahModeCari() {
    const mode = document.getElementById("modeCari").value;
    const input = document.getElementById("inputCari");
    input.value = "";

    if (mode === "id") {
        input.type = "number";
        input.removeAttribute("list");
        input.placeholder = "Masukkan ID (contoh: 1 - 91)...";
    } else {
        input.type = "text";
        input.setAttribute("list", "listMatkulSearch");
        input.placeholder = "Pilih atau ketik mata kuliah...";
    }
}

function cariBinary() {
    const mode = document.getElementById("modeCari").value;
    const raw = document.getElementById("inputCari").value.trim();
    if (!raw) return resetData();

    let hasil = [];
    let langkah = 0;
    let durasi = 0;
    let labelCari = "";
    let statusTeks = "";

    if (mode === "id") {
        const targetId = parseInt(raw);
        labelCari = `ID #${targetId}`;

        const sorted = [...daftarTugas].sort((a, b) => a.id - b.id);
        const t0 = performance.now();
        let left = 0, right = sorted.length - 1;

        while (left <= right) {
            langkah++;
            const mid = Math.floor((left + right) / 2);
            if (sorted[mid].id === targetId) {
                hasil.push(sorted[mid]);
                break;
            } else if (sorted[mid].id < targetId) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        durasi = performance.now() - t0;

        if (hasil.length > 0) {
            const t = hasil[0];
            statusTeks = `ID #${t.id} • ${t.matkul} • ${t.selesai ? "SELESAI" : "PROSES"} (${t.nama})`;
        } else {
            statusTeks = `ID #${targetId} Tidak Ditemukan`;
        }
    } else {
        const targetMk = raw.toLowerCase();
        labelCari = `Matkul: ${raw}`;

        const sorted = [...daftarTugas].sort((a, b) =>
            a.matkul.toLowerCase().localeCompare(b.matkul.toLowerCase())
        );

        const t0 = performance.now();
        let left = 0, right = sorted.length - 1, idxKetemu = -1;

        while (left <= right) {
            langkah++;
            const mid = Math.floor((left + right) / 2);
            const mkMid = sorted[mid].matkul.toLowerCase();

            if (mkMid === targetMk) {
                idxKetemu = mid;
                break;
            } else if (mkMid < targetMk) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        if (idxKetemu !== -1) {
            hasil.push(sorted[idxKetemu]);
            let k = idxKetemu - 1;
            while (k >= 0 && sorted[k].matkul.toLowerCase() === targetMk) {
                hasil.unshift(sorted[k]);
                k--;
            }
            let r = idxKetemu + 1;
            while (r < sorted.length && sorted[r].matkul.toLowerCase() === targetMk) {
                hasil.push(sorted[r]);
                r++;
            }
        }
        durasi = performance.now() - t0;

        if (hasil.length > 0) {
            const jmlSelesai = hasil.filter(t => t.selesai).length;
            const jmlProses = hasil.length - jmlSelesai;
            statusTeks = `${hasil[0].matkul}: ${hasil.length} tugas (${jmlSelesai} Selesai, ${jmlProses} Proses)`;
        } else {
            statusTeks = `Mata kuliah "${raw}" Tidak Ditemukan`;
        }
    }

    currentPage = 1;
    tampilkanData(hasil);
    updateStatus(`<strong>Binary Search (${labelCari}):</strong> ${statusTeks} — ditemukan dalam <strong>${langkah} langkah</strong> (${durasi.toFixed(4)} ms).`);

    riwayatUji.unshift({
        sumber: "Daftar Tugas (Asli)",
        algoritma: `Binary Search (${labelCari})`,
        n: daftarTugas.length,
        bTime: "-",
        bBanding: 0,
        bTukar: 0,
        binTime: durasi.toFixed(4),
        binStep: langkah,
        hasilDetail: statusTeks
    });
    simpanSemua();
    renderRiwayatUji();
    renderGrafikUji();
}

// ==========================================
// 2. PENGUJIAN LAPORAN (50 - 5.000 DATA TUGAS)
// ==========================================
function setJumlahUji(nilai) {
    document.getElementById("jumlahDataUji").value = nilai;
}

function jalankanPengujian() {
    let n = parseInt(document.getElementById("jumlahDataUji").value) || 1000;
    n = Math.min(5000, Math.max(10, n));
    document.getElementById("jumlahDataUji").value = n;

    const skenarioSort = document.getElementById("skenarioSort").value;
    const skenarioSearch = document.getElementById("skenarioSearch").value;

    let dataset = Array.from({ length: n }, (_, i) => {
        const mk = daftarMatkul[i % daftarMatkul.length];
        const selesai = Math.random() > 0.4;
        return {
            id: i + 1,
            nama: `Laporan Pertemuan ${(i % 13) + 1}`,
            matkul: mk,
            selesai
        };
    });

    if (skenarioSort === "random") {
        for (let i = dataset.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [dataset[i], dataset[j]] = [dataset[j], dataset[i]];
        }
    } else if (skenarioSort === "descending") {
        dataset.reverse();
    }

    let arrB = [...dataset];
    let bBanding = 0, bTukar = 0;
    const tb0 = performance.now();
    for (let i = 0; i < arrB.length - 1; i++) {
        for (let j = 0; j < arrB.length - i - 1; j++) {
            bBanding++;
            if (arrB[j].id > arrB[j + 1].id) {
                let tmp = arrB[j];
                arrB[j] = arrB[j + 1];
                arrB[j + 1] = tmp;
                bTukar++;
            }
        }
    }
    const bTime = performance.now() - tb0;

    let targetId;
    if (skenarioSearch === "awal") targetId = arrB[0].id;
    else if (skenarioSearch === "tengah") targetId = arrB[Math.floor(n / 2)].id;
    else if (skenarioSearch === "akhir") targetId = arrB[n - 1].id;
    else targetId = -1;

    let binStep = 0, ditemukan = null;
    const tbin0 = performance.now();
    let left = 0, right = arrB.length - 1;
    while (left <= right) {
        binStep++;
        let mid = Math.floor((left + right) / 2);
        if (arrB[mid].id === targetId) { ditemukan = arrB[mid]; break; }
        else if (arrB[mid].id < targetId) left = mid + 1;
        else right = mid - 1;
    }
    const binTime = performance.now() - tbin0;

    const jmlSelesai = arrB.filter(t => t.selesai).length;
    const jmlProses = n - jmlSelesai;
    const detailSearch = ditemukan
        ? `Ditemukan: ID #${ditemukan.id} • ${ditemukan.matkul} • ${ditemukan.selesai ? "SELESAI" : "PROSES"}`
        : "Target Tidak Ditemukan";

    document.getElementById("resBubbleTime").textContent = `${bTime.toFixed(2)} ms`;
    document.getElementById("resBubbleDetail").textContent = `${jmlSelesai} Selesai • ${jmlProses} Proses`;
    document.getElementById("resBubbleSwap").textContent = `${bTukar.toLocaleString('id-ID')}`;
    document.getElementById("resBubbleComp").textContent = `${bBanding.toLocaleString('id-ID')} perbandingan`;

    document.getElementById("resBinaryTime").textContent = `${binTime.toFixed(4)} ms`;
    document.getElementById("resBinaryDetail").textContent = `Posisi: ${skenarioSearch}`;
    document.getElementById("resBinaryStep").textContent = `${binStep} lhk`;
    document.getElementById("resBinaryStatus").textContent = ditemukan ? (ditemukan.selesai ? "Selesai" : "Proses") : "Tidak Ada";

    riwayatUji.unshift({
        sumber: `Simulasi ${n.toLocaleString('id-ID')} Tugas`,
        algoritma: `Sort (${skenarioSort}) + Search (${skenarioSearch})`,
        n,
        bTime: bTime.toFixed(2),
        bBanding,
        bTukar,
        binTime: binTime.toFixed(4),
        binStep,
        hasilDetail: `${jmlSelesai} Selesai / ${jmlProses} Proses | ${detailSearch}`
    });
    simpanSemua();
    renderRiwayatUji();
    renderGrafikUji();
}

function renderGrafikUji() {
    if (typeof Chart === "undefined") return;
    const dataGrafik = [...riwayatUji].reverse();
    const labels = dataGrafik.map((r, i) => `#${i + 1} (${r.n})`);

    const ctxSort = document.getElementById('chartSortBench').getContext('2d');
    if (chartSortBench) chartSortBench.destroy();
    chartSortBench = new Chart(ctxSort, {
        type: 'bar',
        data: {
            labels,
            datasets: [{ label: 'Waktu (ms)', data: dataGrafik.map(r => r.bTime === "-" ? 0 : parseFloat(r.bTime)), backgroundColor: '#6366f1', borderRadius: 8 }]
        },
        options: { animation: false, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    const ctxSearch = document.getElementById('chartSearchBench').getContext('2d');
    if (chartSearchBench) chartSearchBench.destroy();
    chartSearchBench = new Chart(ctxSearch, {
        type: 'bar',
        data: {
            labels,
            datasets: [{ label: 'Langkah', data: dataGrafik.map(r => r.binStep === "-" ? 0 : parseInt(r.binStep)), backgroundColor: '#10b981', borderRadius: 8 }]
        },
        options: { animation: false, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
}

function renderRiwayatUji() {
    const tbody = document.getElementById("tabelRiwayatUji");
    if (riwayatUji.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Belum ada riwayat. Lakukan pencarian/pengurutan di Daftar Tugas atau jalankan pengujian.</td></tr>`;
        return;
    }
    tbody.innerHTML = riwayatUji.map(r => `
        <tr>
            <td><strong>${r.sumber}</strong><br><small style="color:var(--text-muted)">${r.algoritma}</small></td>
            <td>${r.bTime === "-" ? "-" : r.bTime + " ms"}</td>
            <td>${r.bTime === "-" ? "-" : `${r.bBanding.toLocaleString('id-ID')} bdg / ${r.bTukar.toLocaleString('id-ID')} tkr`}</td>
            <td>${r.binTime === "-" ? "-" : r.binTime + " ms"}</td>
            <td><strong>${r.binStep === "-" ? "" : r.binStep + " lhk • "}</strong>${r.hasilDetail}</td>
        </tr>
    `).join('');
}

function hapusRiwayatUji() {
    riwayatUji = [];
    simpanSemua();
    renderRiwayatUji();
    renderGrafikUji();
}

function unduhCSV() {
    if (riwayatUji.length === 0) return alert("Belum ada riwayat pengujian untuk diunduh.");
    const header = "Sumber,Algoritma,Jumlah Data,Bubble Waktu (ms),Bubble Banding,Bubble Tukar,Binary Waktu (ms),Binary Langkah,Hasil Tugas & Mata Kuliah\n";
    const rows = riwayatUji.map(r =>
        `"${r.sumber}","${r.algoritma}",${r.n},${r.bTime},${r.bBanding},${r.bTukar},${r.binTime},${r.binStep},"${r.hasilDetail}"`
    ).join("\n");

    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "Laporan_Tugas_TaskCampus.csv";
    a.click();
    URL.revokeObjectURL(url);
}

// Inisialisasi
terapkanProfil();
renderKelompok();
tampilkanData(daftarTugas);
renderRiwayatUji();
renderGrafikUji();
