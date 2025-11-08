const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const CELL_SIZE = 40;
const ROWS = canvas.height / CELL_SIZE; // 800/40 = 20 lignes
const COLS = canvas.width / CELL_SIZE;  // 600/40 = 15 colonnes

let worm = { x: 7, y: 18 };

// Zones (os) avec position approximative sur le corps
const zones = [
    {x: 7, y: 1, name: "Crâne", desc: "Os qui protège le cerveau"},
    {x: 5, y: 2, name: "Cage thoracique", desc: "Protège le cœur et les poumons"},
    {x: 6, y: 2, name: "Cage thoracique", desc: "Protège le cœur et les poumons"},
    {x: 7, y: 2, name: "Cage thoracique", desc: "Protège le cœur et les poumons"},
    {x: 4, y: 6, name: "Bassin", desc: "Structure osseuse qui supporte le tronc"},
    {x: 5, y: 6, name: "Bassin", desc: "Structure osseuse qui supporte le tronc"},
    {x: 4, y: 3, name: "Humerus gauche", desc: "Os du bras gauche, entre épaule et coude"},
    {x: 11, y: 3, name: "Humerus droit", desc: "Os du bras droit, entre épaule et coude"},
    {x: 5, y: 8, name: "Tibia gauche", desc: "Os long de la jambe gauche, sous le genou"},
    {x: 6, y: 8, name: "Tibia gauche", desc: "Os long de la jambe gauche, sous le genou"},
    {x: 8, y: 8, name: "Tibia droit", desc: "Os long de la jambe droite, sous le genou"},
    {x: 9, y: 8, name: "Tibia droit", desc: "Os long de la jambe droite, sous le genou"}
];

// Gestion du clavier
document.addEventListener("keydown", (e) => {
    switch(e.key){
        case "ArrowUp": moveWorm(0,-1); break;
        case "ArrowDown": moveWorm(0,1); break;
        case "ArrowLeft": moveWorm(-1,0); break;
        case "ArrowRight": moveWorm(1,0); break;
    }
});

function moveWorm(dx, dy){
    worm.x += dx;
    worm.y += dy;

    // Limites
    if(worm.x < 0) worm.x = 0;
    if(worm.x >= COLS) worm.x = COLS - 1;
    if(worm.y < 0) worm.y = 0;
    if(worm.y >= ROWS) worm.y = ROWS - 1;

    // Collision avec os
    for(let zone of zones){
        if(zone.x === worm.x && zone.y === worm.y){
            document.getElementById("message").innerHTML = 
                `Vous avez touché: <b>${zone.name}</b><br>Définition: ${zone.desc}`;
            // Reset la position
            worm.x = 7;
            worm.y = 18;
            break;
        }
    }

    drawGame();
}

function drawBody(){
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;

    // Tête
    ctx.beginPath();
    ctx.arc(7*CELL_SIZE + CELL_SIZE/2, 1*CELL_SIZE + CELL_SIZE/2, CELL_SIZE/2, 0, Math.PI*2);
    ctx.stroke();

    // Thorax
    ctx.strokeRect(4*CELL_SIZE, 2*CELL_SIZE, 7*CELL_SIZE, 4*CELL_SIZE);

    // Bassin
    ctx.strokeRect(4*CELL_SIZE, 6*CELL_SIZE, 7*CELL_SIZE, 2*CELL_SIZE);

    // Bras (approximatif)
    ctx.strokeRect(3*CELL_SIZE, 2*CELL_SIZE, 1*CELL_SIZE, 4*CELL_SIZE); // bras gauche
    ctx.strokeRect(11*CELL_SIZE, 2*CELL_SIZE, 1*CELL_SIZE, 4*CELL_SIZE); // bras droit

    // Jambes
    ctx.strokeRect(5*CELL_SIZE, 8*CELL_SIZE, 2*CELL_SIZE, 6*CELL_SIZE); // jambe gauche
    ctx.strokeRect(8*CELL_SIZE, 8*CELL_SIZE, 2*CELL_SIZE, 6*CELL_SIZE); // jambe droite
}

function drawGame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Dessiner le corps humain approximatif
    drawBody();

    // Dessiner le ver
    ctx.fillStyle = "green";
    ctx.fillRect(worm.x*CELL_SIZE, worm.y*CELL_SIZE, CELL_SIZE, CELL_SIZE);

    // Dessiner les os
    ctx.fillStyle = "red";
    for(let zone of zones){
        ctx.fillRect(zone.x*CELL_SIZE, zone.y*CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }
}

drawGame();
