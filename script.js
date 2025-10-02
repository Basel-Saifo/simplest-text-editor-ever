let typeArea = document.querySelector('textarea');
let g1 = document.querySelectorAll('.ita-bod-g1');
let g2 = document.querySelectorAll('.sub-sup-g2');
let back = document.querySelector('#back');
let forward = document.querySelector('#forward');
let g4 = document.querySelectorAll('.lister');
let g5 = document.querySelectorAll('.align-texter');
let fontSizeSelector = document.querySelector('#font-size-choser');
let colorPainter = document.querySelector('#text-color');

function theGuardian() {
    typeArea.value = '';
    colorPainter.value = '#000000';
    fontSizeSelector.value = '16';
    typeArea.style.color = colorPainter.value;
    typeArea.style.fontSize = fontSizeSelector.value;
    document.body.onkeyup = function (e) {
        if (e.code == "Space" || e.keyCode == 32 || e.code == "Enter") {
            let gonnaSAveYou = typeArea.value.trim();
            if (historyBack.length > 0) {
                if (historyBack[historyBack.length - 1] !== gonnaSAveYou && gonnaSAveYou !== "" && gonnaSAveYou !== " ") {
                    historyBack.push(gonnaSAveYou);
                }
                else {
                    console.log('The Item is already Exist!');
                }
            }
            else if (historyBack.length === 0 && gonnaSAveYou !== "" && gonnaSAveYou !== " ") {
                historyBack.push(gonnaSAveYou);
            }
            else {
                console.log('Invalid input!');
            }
            console.log(`Back: ${historyBack}`);
        }
    }
}
function updateFontWeight() {
    let g1Activated = document.querySelectorAll('.g1-activated');
    switch (g1Activated.length) {
        case 1:
            switch (g1Activated[0].id) {
                case 'bold':
                    typeArea.style.fontWeight = g1Activated[0].id
                    typeArea.style.fontStyle = 'normal'
                    break;
                case 'italic':
                    typeArea.style.fontStyle = g1Activated[0].id
                    typeArea.style.fontWeight = 'normal'
                    break;
            }
            break;
        case 2:
            for (let whoAreYou = 0; whoAreYou < 2; whoAreYou++) {
                if (g1Activated[whoAreYou].id === 'bold') {
                    typeArea.style.fontWeight = g1Activated[whoAreYou].id
                }
                if (g1Activated[whoAreYou].id === 'italic') {
                    typeArea.style.fontStyle = g1Activated[whoAreYou].id
                }
            }
            break;
        default:
            typeArea.style.fontWeight = 'normal';
            typeArea.style.fontStyle = 'normal';
            break;
    }
}
function subORsup() {
    let g2Activated = document.querySelectorAll('.g2-activated');
    switch (g2Activated.length) {
        case 1:
            switch (g2Activated[0].id) {
                case 'subscript':
                    typeArea.style.fontVariantPosition = 'sub'
                    // typeArea.style.fontSize = 'smaller'
                    break;
                case 'superscript':
                    typeArea.style.fontVariantPosition = 'super'
                    // typeArea.style.fontSize = 'smaller'
                    break;
            }
            break;
        default:
            typeArea.style.fontVariantPosition = 'normal'
            typeArea.style.fontSize = 'normal'
            break;
    }
}
function aligner(position) {
    console.log(position);
    typeArea.style.textAlign = position;
}
function listerMisterHaHa() {
    lines = typeArea.value.split('\n');
    let listType = document.querySelectorAll('.g4-activated');

    document.body.onkeyup = null;

    if (listType.length > 0) {
        if (listType[0].id === 'ordered') {
            if (typeArea.value === '') {
                let lineNum = lines.length
                typeArea.value = `${lineNum}.`;
                document.body.onkeyup = function (e) {
                    if (e.code == "Enter") {
                        lineNum++
                        typeArea.value += `${lineNum}.`;
                    }
                }
            }
            typeArea.value = lines.map((x, i) => {
                if (x[0] === '@' || (!isNaN(parseInt(x[0])) && parseInt(x[0]) >= 1)) {
                    x = [...x].slice(2).join('');
                }
                return `${i + 1}.${x}`
            }).join('\n');
        }
        else if (listType[0].id === 'unordered') {
            typeArea.value = lines.map((x) => {
                if (x[0] === '@' || (!isNaN(parseInt(x[0])) && parseInt(x[0]) >= 1)) {
                    x = [...x].slice(2).join('');
                }
                return `@.${x}`
            }).join('\n');
        }
    }
    else {
        typeArea.value = lines.map((x) => {
            if (x[0] === '@' || (!isNaN(parseInt(x[0])) && parseInt(x[0]) >= 1)) {
                x = [...x].slice(2).join('');
            }
            return x;
        }).join('\n');
    }
}

let lines = []
let historyBack = []
let historyForward = []

g1.forEach((x) => {
    x.addEventListener('click', () => {
        x.classList.toggle('g1-activated');
        updateFontWeight();
    });
})
g2.forEach((x) => {
    x.addEventListener('click', () => {
        if (x.id === 'subscript') {
            x.classList.toggle('g2-activated');
            g2[1].classList.remove('g2-activated');
            subORsup();
        }
        else if (x.id === 'superscript') {
            x.classList.toggle('g2-activated');
            g2[0].classList.remove('g2-activated');
            subORsup();
        }
    });
})
back.addEventListener('click', () => {
    let latestItemBack = historyBack[historyBack.length - 1]
    if (historyBack.length > 0) {
        if (historyForward.length > 0 && historyForward[historyForward.length - 1] !== latestItemBack) {
            typeArea.value = latestItemBack;
            historyForward.push(historyBack.pop());
            console.log(`Forward: ${historyForward}`)
            console.log(`Back: ${historyBack}`);
        }
        else if (historyForward.length === 0) {
            typeArea.value = latestItemBack;
            historyForward.push(historyBack.pop());
            console.log(`Forward: ${historyForward}`)
            console.log(`Back: ${historyBack}`);
        }
    }
    else if (historyBack.length === 0) {
        console.log('There is nothing to go back for!');
    }
});
forward.addEventListener('click', () => {
    let latestItemforward = historyForward[historyForward.length - 1];
    if (historyForward.length > 0) {
        if (historyBack.length > 0 && historyBack[historyBack.length - 1] !== latestItemforward) {
            typeArea.value = latestItemforward;
            historyBack.push(historyForward.pop());
            console.log(`Forward: ${historyForward}`)
            console.log(`Back: ${historyBack}`);
        }
        else if (historyBack.length === 0) {
            typeArea.value = latestItemforward;
            historyBack.push(historyForward.pop());
            console.log(`Forward: ${historyForward}`)
            console.log(`Back: ${historyBack}`);
        }
    }
    else if (historyForward.length === 0) {
        console.log('There is nothing to go forward for!');
    }
})
g4.forEach((x) => {
    x.addEventListener('click', () => {
        x.classList.toggle('g4-activated');
        for (let v = 0; v < g4.length; v++) {
            if (g4[v].id !== x.id) {
                g4[v].classList.remove('g4-activated');
            }
        }
        listerMisterHaHa();
    });
})
g5.forEach((x) => {
    x.addEventListener('click', () => {
        x.classList.add('g5-activated');
        for (let v = 0; v < g5.length; v++) {
            if (g5[v].id !== x.id) {
                g5[v].classList.remove('g5-activated');
            }
        }
        aligner(x.id);
    })
})
fontSizeSelector.addEventListener('click', () => {
    typeArea.style.fontSize = `${fontSizeSelector.value}px`;
})
colorPainter.addEventListener('input', () => {
    typeArea.style.color = colorPainter.value;
})

theGuardian();