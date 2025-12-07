function vote(paslon) {
  // Gunakan Firebase Transaction agar aman saat banyak yang vote
  const votesRef = db.ref('votes');
  votesRef.transaction(current => {
    if (current === null) {
      current = { paslon1: 0, paslon2: 0 };
    }
    if (paslon === 1) current.paslon1++;
    else if (paslon === 2) current.paslon2++;
    return current;
  });

  // Tampilkan notifikasi
  document.getElementById('chosen').textContent = 
    paslon === 1 ? "Paslon 1 (Ahmad & Siti)" : "Paslon 2 (Budi & Rina)";
  document.getElementById('candidatesSection').style.display = 'none';
  document.getElementById('resultBox').style.display = 'block';

  // Hitung mundur 8 detik
  let seconds = 8;
  document.getElementById('seconds').textContent = seconds;
  const countdown = setInterval(() => {
    seconds--;
    document.getElementById('seconds').textContent = seconds;
    if (seconds <= 0) {
      clearInterval(countdown);
      document.getElementById('candidatesSection').style.display = 'flex';
      document.getElementById('resultBox').style.display = 'none';
    }
  }, 1000);
}