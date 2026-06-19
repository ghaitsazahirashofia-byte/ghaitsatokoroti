document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah halaman reload otomatis
    
    // Ambil data inputan
    const name = document.getElementById('name').value;
    const subject = document.getElementById('subject').value;

    // Tampilkan pesan konfirmasi sukses mirip aplikasi asli
    alert(`Terima kasih ${name}!\nPesan mengenai "${subject}" telah berhasil terkirim. Tim Bread Tale akan segera menghubungi Anda.`);
    
    // Reset form agar kosong kembali
    this.reset();
});