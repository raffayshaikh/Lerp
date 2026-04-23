const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const slider = document.getElementById("input-value");
const tValue = document.getElementById("t-value");

// Point A and B
const A = { x: 100, y: 200 };
const B = { x: 500, y: 300 };

// Lerp function
function lerp(a, b, t) {
    return a + (b - a) * t;
}

function draw() {
    const t = slider.value  ;

    // Update UI text
    tValue.innerText = t;

    // Calculate point position
    const x = lerp(A.x, B.x, t);
    const y = lerp(A.y, B.y, t);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw line A → B
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(B.x, B.y);
    ctx.stroke();

    // Draw A point

    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
}

// slider event
slider.addEventListener("input", draw);

// initial render
draw();