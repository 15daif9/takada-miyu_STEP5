const textInput = document.getElementById('textInput');
const showBtn = document.getElementById('showBtn');
const bgBtn = document.getElementById('bgBtn');
const output = document.getElementById('output');
const displayArea = document.getElementById('displayArea');

const MAX_ROWS = 3;
const DISPLAY_AREA_COLORS = ['lightblue', 'lightgreen', 'lightcoral'];

let addCount = 0;
let displayAreaColorIndex = -1;

function cycleDisplayAreaColor() {
    displayAreaColorIndex = (displayAreaColorIndex + 1) % DISPLAY_AREA_COLORS.length;
    displayArea.style.backgroundColor = DISPLAY_AREA_COLORS[displayAreaColorIndex];
}

function syncShowButton() {
    showBtn.hidden = addCount >= 3;
}

showBtn.addEventListener('click', () => {
    const value = textInput.value.trim();
    if (value === '') {
        alert('入力値が空です');
        return;
    }

    cycleDisplayAreaColor();
    displayArea.textContent = value;

    textInput.value = '';
    textInput.focus();

    const tr = document.createElement('tr');
    const tdText = document.createElement('td');
    tdText.textContent = value;

    const tdAction = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.textContent = '削除';
    delBtn.addEventListener('click', () => {
        tr.remove();
        addCount = Math.max(0, addCount - 1);
        syncShowButton();
        const highlighted = output.querySelector('tr.highlight td');
        displayArea.textContent = highlighted?.textContent ?? '';
    });

    tdAction.appendChild(delBtn);
    tr.appendChild(tdText);
    tr.appendChild(tdAction);
    output.appendChild(tr);

    while (output.children.length > MAX_ROWS) {
        output.firstElementChild.remove();
    }

    for (const row of output.querySelectorAll('tr.highlight')) {
        row.classList.remove('highlight');
    }
    tr.classList.add('highlight');

    addCount += 1;
    syncShowButton();
});

bgBtn.addEventListener('click', () => {
    cycleDisplayAreaColor();
});

for (let i = 1; i <= 5; i += 1) {
    console.log(`ループ ${i} 回目`);
}
