const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const map = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,0,0,0,1,0,1],
    [1,0,1,0,0,0,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1],
];

const player = { x: 1.5, y: 1.5, dir: 0, speed: 0 };
const monster = { x: 5, y: 5, active: false };
let battery = 100;

// Input Handling
const keys = {};
window.onkeydown = (e) => keys[e.key] = true;
window.onkeyup = (e) => keys[e.key] = false;

function movePlayer() {
    if (keys['w']) { player.x += Math.cos(player.dir) * 0.05; player.y += Math.sin(player.dir) * 0.05; }
    if (keys['s']) { player.x -= Math.cos(player.dir) * 0.05; player.y -= Math.sin(player.dir) * 0.05; }
    if (keys['a']) player.dir -= 0.04;
    if (keys['d']) player.dir += 0.04;
}

function drawRaycaster() {
    const fov = Math.PI / 3;
    for (let i = 0; i < canvas.width; i++) {
        let rayAngle = (player.dir - fov / 2) + (i / canvas.width) * fov;
        let distance = 0;
        let hit = false;
        
        while (!hit && distance < 15) {
            distance += 0.05;
            let tx = Math.floor(player.x + Math.cos(rayAngle) * distance);
            let ty = Math.floor(player.y + Math.sin(rayAngle) * distance);
            if (map[ty][tx] === 1) hit = true;
        }

        // Draw Walls with Darkness (Distance-based brightness)
        let wallHeight = canvas.height / distance;
        let brightness = Math.max(0, 255 - (distance * 30));
        ctx.fillStyle = `rgb(${brightness}, ${brightness/2}, ${brightness/2})`;
        ctx.fillRect(i, (canvas.height - wallHeight) / 2, 1, wallHeight);
    }
}

function updateMonster() {
    let dx = player.x - monster.x;
    let dy = player.y - monster.y;
    let dist = Math.sqrt(dx*dx + dy*dy);

    if (dist < 5) monster.active = true;
    if (monster.active) {
        monster.x += dx * 0.01;
        monster.y += dy * 0.01;
    }

    if (dist < 0.4) triggerJumpscare();
}

function triggerJumpscare() {
    document.getElementById('jumpscare').style.display = 'block';
    // You will add the image link in Phase 3
    setTimeout(() => location.reload(), 1500);
}

function loop() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    movePlayer();
    drawRaycaster();
    updateMonster();
    requestAnimationFrame(loop);
}

loop();