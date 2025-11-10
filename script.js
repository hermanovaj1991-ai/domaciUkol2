// Napište funkci max3, která vrátí největší ze tří zadaných čísel. Opět se vyhněte použití funkce Math.max.

function max3 (a,b,c) {
if (a > b) {
    if (a > c) {
        return a
    } else {
        return c
    }
} else {
    if (b > c) {
        return b
    } else {
        return c
    }
}
}

document.body.innerHTML += max3(6,92,8)