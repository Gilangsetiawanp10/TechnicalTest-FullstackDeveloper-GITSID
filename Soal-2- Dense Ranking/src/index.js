// src/index.js
// Soal 2 - Dense Ranking (JavaScript)
// Fungsi utama: denseRanking(leaderboardScores, playerScores)
// Mengembalikan array ranking (dense) untuk setiap skor pemain

/**
 * Menghitung dense ranks untuk daftar skor pemain berdasarkan leaderboard.
 * @param {number[]} leaderboardScores - array skor leaderboard, terurut menurun (boleh ada duplikat).
 * @param {number[]} playerScores - array skor pemain (dalam urutan bermain).
 * @returns {number[]} - array rank untuk setiap skor pemain.
 */
function denseRanking(leaderboardScores, playerScores) {
  // 1) Buat array uniqRanks: skor unik dari leaderboard (menurun)
  const uniqueScores = [];
  let last = null;
  for (let s of leaderboardScores) {
    if (s !== last) {
      uniqueScores.push(s);
      last = s;
    }
  }
  // uniqueScores is sorted descending

  const results = [];

  // Kita akan cari posisi rank untuk tiap pemain.
  // Karena uniqueScores terurut menurun, kita bisa gunakan pointer dari akhir
  // (paling kecil) dan maju mundur untuk total O(n + m).
  let idx = uniqueScores.length - 1; // pointer ke akhir (skor paling kecil)

  for (let score of playerScores) {
    // geser idx ke kiri selama pemain > uniqueScores[idx]
    while (idx >= 0 && score > uniqueScores[idx]) {
      idx--;
    }
    // setelah loop:
    // jika idx < 0 => pemain lebih besar dari semua leaderboard => rank 1
    // jika uniqueScores[idx] === score => rank = idx + 1
    // jika uniqueScores[idx] > score => rank = idx + 2 (karena dense ranking)
    if (idx < 0) {
      results.push(1);
    } else if (uniqueScores[idx] === score) {
      results.push(idx + 1);
    } else {
      results.push(idx + 2);
    }
  }

  return results;
}

// helper: format output space-separated (sesuai sample)
function formatRanks(arr) {
  return arr.join(" ");
}

// ------------------------------------------------------------------
// Tiga contoh pemanggilan (sesuai aturan: 3 input berbeda)
const examples = [
  {
    // Contoh dari soal
    name: "Contoh Soal",
    leaderboard: [100, 100, 50, 40, 40, 20, 10],
    players: [5, 25, 50, 120],
  },
  {
    // Contoh 2: pemain menambah skor naik turun
    name: "Contoh 2",
    leaderboard: [200, 150, 150, 120, 100, 100, 50],
    players: [50, 100, 110, 200, 250],
  },
  {
    // Contoh 3: leaderboard semua unik, pemain skor bervariasi
    name: "Contoh 3",
    leaderboard: [99, 88, 77, 66, 55],
    players: [60, 77, 100],
  },
];

examples.forEach((ex, i) => {
  const ranks = denseRanking(ex.leaderboard, ex.players);
  console.log(`Example ${i + 1} - ${ex.name}`);
  console.log(`Leaderboard: ${ex.leaderboard.join(" ")}`);
  console.log(`Players:     ${ex.players.join(" ")}`);
  console.log(`Output ranks:${formatRanks(ranks)}`);
  console.log("-----------------------------------------");
});

// Jika ingin mengekspor fungsi untuk testing / penggunaan lain:
// module.exports = { denseRanking };
