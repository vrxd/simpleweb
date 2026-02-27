
const phantom = "FLAG{qu4ntum_bypass_attempt}";

async function fetchTruth() {
    const r = await fetch("flag.txt");
    return (await r.text()).trim();
}

function decodeLayer1(s) {
    return atob(s);
}

function decodeLayer2(s) {
    return s.split("").reverse().join("");
}

function xorLayer(str, key) {
    return str.split("").map(c => 
        String.fromCharCode(c.charCodeAt(0) ^ key)
    ).join("");
}

function caesarBack(str, shift) {
    return str.split("").map(c => 
        String.fromCharCode(c.charCodeAt(0) - shift)
    ).join("");
}

function deriveKey() {
    const style = getComputedStyle(document.documentElement);
    const a = parseInt(style.getPropertyValue("--hx1"));
    const b = parseInt(style.getPropertyValue("--hx2"));
    const c = parseInt(style.getPropertyValue("--hx3"));
    return (a + b + c) % 30; 
}

document.getElementById("btn").addEventListener("click", async () => {

    const userInput = document.getElementById("key").value;

    const encrypted = await fetchTruth();
    const l1 = decodeLayer1(encrypted);
    const l2 = decodeLayer2(l1);

    const xorKey = 23;
    const afterXor = xorLayer(l2, xorKey);

    const shift = 5;
    const finalFlag = caesarBack(afterXor, shift);

    if(userInput === "layer") {
        document.getElementById("output").innerText = finalFlag;
    } else {
        document.getElementById("output").innerText = phantom;
    }
});

// Silent DevTools detection
setInterval(() => {
    if (window.outerWidth - window.innerWidth > 160) {
        console.clear();
    }
}, 1000);
