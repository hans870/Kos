// ============ DATA USER DEMO ============
const USERS = {
    admin: { password: 'admin123', nama: 'Pak Bambang', role: 'admin' },
    andi:  { password: 'penghuni123', nama: 'Andi Santoso', role: 'penghuni', kamar: 'A-01' }
};

// ============ LOGIN ============
function handleLogin(e) {
    e.preventDefault();
    const role = document.getElementById('role').value;
    const username = document.getElementById('username').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    if (!role) { alert('Silakan pilih peran terlebih dahulu.'); return; }

    const user = USERS[username];
    if (!user || user.password !== password) {
        alert('Username atau password salah.');
        return;
    }
    if (user.role !== role) {
        alert(`Akun ini bukan untuk peran ${role}.`);
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify({ username, ...user }));
    window.location.href = user.role === 'admin'
        ? 'admin/dashboard.html'
        : 'penghuni/dashboard.html';
}

// ============ AUTH GUARD ============
function checkAuth(requiredRole) {
    const raw = localStorage.getItem('currentUser');
    if (!raw) { window.location.href = '../index.html'; return null; }
    const user = JSON.parse(raw);
    if (user.role !== requiredRole) {
        window.location.href = '../index.html';
        return null;
    }
    return user;
}

function logout() {
    if (confirm('Keluar dari akun?')) {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    }
}

// ============ DATA PENGHUNI ============
const PENGHUNI_KEY = 'daftarPenghuni';

function getDaftarPenghuni() {
    const raw = localStorage.getItem(PENGHUNI_KEY);
    return raw ? JSON.parse(raw) : [];
}
function simpanDaftarPenghuni(list) {
    localStorage.setItem(PENGHUNI_KEY, JSON.stringify(list));
}

function buatUsername(namaLengkap) {
    const dasar = namaLengkap.trim().toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '_');
    const list = getDaftarPenghuni();
    let username = dasar, counter = 1;
    while (list.some(p => p.username === username)) {
        username = dasar + counter;
        counter++;
    }
    return username;
}

// Format: huruf besar+kecil+angka, 12 karakter (contoh: SquXlixa87Ap)
function generatePassword() {
    const hurufBesar = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const hurufKecil = 'abcdefghijkmnopqrstuvwxyz';
    const angka = '23456789';
    const semua = hurufBesar + hurufKecil + angka;
    let pw = '';
    pw += hurufBesar[Math.floor(Math.random() * hurufBesar.length)];
    pw += hurufKecil[Math.floor(Math.random() * hurufKecil.length)];
    pw += angka[Math.floor(Math.random() * angka.length)];
    for (let i = 3; i < 12; i++) {
        pw += semua[Math.floor(Math.random() * semua.length)];
    }
    return pw.split('').sort(() => Math.random() - 0.5).join('');
}

function tambahPenghuni(nama, kamar, hp) {
    const list = getDaftarPenghuni();
    const baru = {
        id: Date.now(),
        nama: nama.trim(),
        kamar: kamar.trim(),
        hp: hp.trim(),
        username: buatUsername(nama),
        password: generatePassword(),
        tanggalMasuk: new Date().toLocaleDateString('id-ID'),
        status: 'Aktif'
    };
    list.push(baru);
    simpanDaftarPenghuni(list);
    return baru;
}

function hapusPenghuni(id) {
    simpanDaftarPenghuni(getDaftarPenghuni().filter(p => p.id !== id));
}
