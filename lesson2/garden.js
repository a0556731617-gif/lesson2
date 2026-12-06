// חלק ד - הגינה שלי
let plant;
let log;
let day;

function createPlant(choice) {
    if (choice === 1) {
        return {
            name: "חמניה",
            emoji: "🌻",
            height: 0,
            goal: 100,
            health: 120,
            maxHealth: 120,
            power: 10,
            fertilizer: 2
        };
    }
    else if (choice === 2) {
        return {
            name: "עגבנייה",
            emoji: "🍅",
            height: 0,
            goal: 100,
            health: 90,
            maxHealth: 90,
            power: 14,
            fertilizer: 2
        };
    }
    else {
        return {
            name: "גזר",
            emoji: "🥕",
            height: 0,
            goal: 100,
            health: 100,
            maxHealth: 100,
            power: 12,
            fertilizer: 2
        };
    }
}

function progressBar(value, max, color) {
    const percent = Math.round(Math.min(value, max) / max * 100);
    return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
        <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
    </div>`;
}

function plantCard(p) {
    return `
        <div style="border:2px solid #ccc; border-radius:15px; padding:20px; margin:20px auto; width:300px">
<h1>${p.height < 30 ? "🌱" : p.height < 70 ? "🌿" : p.emoji}</h1>            <h2>${p.name}</h2>

            <p>📏 ${p.height} / ${p.goal} ס"מ</p>
            ${progressBar(p.height, p.goal, "green")}

            <p>💚 ${p.health} / ${p.maxHealth}</p>
            ${progressBar(p.health, p.maxHealth, "orange")}
        </div>
    `;
}

function render() {
    const title = `יום ${day}`;

    const controls = `
        <button onclick="nextDay(water)">💧 השקיה</button>
        <button onclick="nextDay(sun)">☀️ שמש</button>
        <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>
    `;

    document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
        <h2>${title}</h2>
        ${plantCard(plant)}
        <p style="min-height:50px">${log}</p>
        <div>${controls}</div>
    </div>`;
}

function startGame() {
    plant = createPlant(Math.floor(Math.random() * 3) + 1);
    log = "הצמח נזרע! בחרי איך לטפל בו";
    day = 1;
    render();
}


const roll = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function water(p) {
    let growth = roll(p.power - 3, p.power + 3);

    let oldHeight = p.height;
    p.height = Math.min(p.height + growth, p.goal);

    let actualGrowth = p.height - oldHeight;

    return `💧 ${p.name}: השקיה, הצמח גבה ב-${actualGrowth} ס"מ`;
}

function sun(p) {
    if (Math.random() < 0.3) {
        return `☁️ ${p.name}: הגיע ענן! הצמח לא קיבל שמש`;
    }

    let growth = roll(p.power + 5, p.power * 2);

    let oldHeight = p.height;
    p.height = Math.min(p.height + growth, p.goal);

    let actualGrowth = p.height - oldHeight;

    return `☀️ ${p.name}: שמש נעימה, הצמח גבה ב-${actualGrowth} ס"מ`;
}

function fertilize(p, amount = 30) {
    if (p.fertilizer === 0) {
        return `🧪 ${p.name}: נגמר הדשן!`;
    }

    p.fertilizer--;

    let oldHealth = p.health;
    p.health = Math.min(p.health + amount, p.maxHealth);

    let addedHealth = p.health - oldHealth;

    return `🧪 ${p.name}: קיבל דשן והבריאות עלתה ב-${addedHealth}`;
}

function heatWave(p) {
    let damage = roll(10, 18);

    p.health = Math.max(p.health - damage, 0);

    return `🔥 גל חום פגע ב-${p.name}: ירדו ${damage} נקודות בריאות`;
}

function caterpillars(p) {
    let damage = roll(12, 22);

    p.health = Math.max(p.health - damage, 0);

    return `🐛 זחלים אכלו מהעלים של ${p.name}: ירדו ${damage} נקודות בריאות`;
}

function nextDay(careAction) {
    // אם המשחק הסתיים, לא ממשיכים
    if (plant.height >= plant.goal || plant.health <= 0) {
        return;
    }

    // ביצוע הטיפול שנבחר
    log = careAction(plant);

    // אם הצמח עדיין לא הגיע לגובה 100
    if (plant.height < plant.goal) {

        // בחירת בעיה אקראית
        const problem = Math.random() < 0.7 ? caterpillars : heatWave;

        // ביצוע הבעיה והוספת ההודעה
        log = log + "<br>" + problem(plant);
    }

    // מעבר ליום הבא
    day++;

    // הצגת המסך מחדש
    render();
}

function getResult() {
    if (plant.height >= plant.goal) {
        return "grown";
    }

    if (plant.health <= 0) {
        return "wilted";
    }

    return null;
}

startGame();
