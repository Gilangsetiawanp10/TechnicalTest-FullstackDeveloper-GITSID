function highestPalindrome(s, k) {
    const arr = s.split('');
    const changed = {};

    // ----- Tahap 1: Bikin palindrome minimal -----
    function makePalindrome(left, right, k) {
        if (left >= right) return k;

        if (arr[left] === arr[right]) {
            return makePalindrome(left + 1, right - 1, k);
        }

        // Jika berbeda, pilih angka yang lebih besar
        const maxDigit = arr[left] > arr[right] ? arr[left] : arr[right];
        arr[left] = arr[right] = maxDigit;

        // Simpan bahwa pasangan ini diubah
        changed[left] = true;

        return makePalindrome(left + 1, right - 1, k - 1);
    }

    let remaining = makePalindrome(0, arr.length - 1, k);
    if (remaining < 0) return "-1";

    // ----- Tahap 2: Upgrade jadi highest (ubah ke '9') -----
    function maximize(left, right, remaining) {
        if (left > right) return;

        if (left === right) {
            // Tengah bisa jadi 9 kalau masih ada k
            if (remaining > 0) arr[left] = '9';
            return;
        }

        if (arr[left] !== '9') {
            if (changed[left] && remaining >= 1) {
                // Sudah pernah diganti, upgrade ke 9 lebih murah (k=1)
                arr[left] = arr[right] = '9';
                maximize(left + 1, right - 1, remaining - 1);
                return;
            } 
            else if (!changed[left] && remaining >= 2) {
                // Belum pernah diganti, upgrade ke 9 butuh k=2
                arr[left] = arr[right] = '9';
                maximize(left + 1, right - 1, remaining - 2);
                return;
            }
        }

        // Tidak diupgrade → lanjut saja
        maximize(left + 1, right - 1, remaining);
    }

    maximize(0, arr.length - 1, remaining);
    return arr.join('');
}



console.log(highestPalindrome("3943", 1));     // 3993
console.log(highestPalindrome("932239", 2));   // 992299
