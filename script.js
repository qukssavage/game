const block = document.querySelector('.block');
const btn = document.querySelector('.btn');
const box = document.querySelector('.box');

btn.addEventListener('click', () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    block.style.background = `rgb(${r}, ${g}, ${b})`;
});

block.addEventListener('click', () => {
    // Рандомный цвет
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    block.style.background = `rgb(${r}, ${g}, ${b})`;

    // Рандомная позиция
    let t = Math.floor(Math.random() * box.clientHeight);
    let l = Math.floor(Math.random() * box.clientWidth);
    block.style.top = `${t}px`;
    block.style.left = `${l}px`;

    // Рандомный размер
    let w = Math.floor(Math.random() * 100) + 50;
    let h = Math.floor(Math.random() * 100) + 50;
    block.style.width = `${w}px`;
    block.style.height = `${h}px`;

    // Рандомная фигура
    const figurePaths = {
        square: '0% 0%, 100% 0%, 100% 100%, 0% 100%',
        circle: '50% 0%, 100% 50%, 50% 100%, 0% 50%',
        triangle: '50% 0%, 100% 100%, 0% 100%',
        octagon: '30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%',
        heptagon: '50% 0%, 90% 20%, 90% 80%, 50% 100%, 10% 80%, 10% 20%',
        hexagon: '25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%',
        pentagon: '50% 0%, 100% 38%, 81% 100%, 19% 100%, 0% 38%',
        nonagon: '50% 0%, 80% 10%, 100% 40%, 90% 80%, 50% 100%, 10% 80%, 0% 40%, 20% 10%',
        decagon: '50% 0%, 80% 5%, 95% 30%, 90% 70%, 50% 100%, 10% 70%, 5% 30%, 20% 5%',
        bevel: '20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%',
        rabbet: '0% 0%, 100% 0%, 100% 100%, 0% 100%, 20% 80%, 80% 80%, 80% 20%, 20% 20%',
        elipse: '50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%',
        trapeziod: '20% 0%, 80% 0%, 100% 100%, 0% 100%',
        parallelogram: '25% 0%, 75% 0%, 100% 100%, 50% 100%',
    };

    function getFigure(name) {
        return figurePaths[name] || figurePaths.square;
    }

    const figureNames = Object.keys(figurePaths);
    const randomFigure = figureNames[Math.floor(Math.random() * figureNames.length)];
    block.style.clipPath = `polygon(${getFigure(randomFigure)})`;
});
