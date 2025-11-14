// ---------------------------------------------
// Soal 1 - A000124 (OEIS)
// Rumus: a(n) = 1 + (n * (n - 1)) / 2
// ---------------------------------------------

function a000124Sequence(n) {
    const result = [];

    for (let i = 1; i <= n; i++) {
        const value = 1 + (i * (i - 1)) / 2;
        result.push(value);
    }

    return result;
}

function formatOutput(arr) {
    return arr.join("-");
}

// ---------------------------------------------
// 3 contoh pemanggilan sesuai instruksi soal
// ---------------------------------------------

const examples = [7, 1, 10];

examples.forEach((input) => {
    const seq = a000124Sequence(input);
    console.log(`Input: ${input}`);
    console.log(`Output: ${formatOutput(seq)}`);
    console.log("----------------------------------");
});
