// 表示条件と選択元素を管理する。
const bl = document.querySelector('#bl');
const mode = document.querySelector('#mode');
const table = document.querySelector('#table');
let selected = 29;
const query = new URLSearchParams(location.search);
if (['BL11', 'BL07'].includes(query.get('bl'))) bl.value = query.get('bl');
function node(tag, text, cls) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    return el;
}
// Excelの色をそのまま使用し、エネルギーから測定可否を推定しない。
function render() {
    const b = bl.value;
    table.replaceChildren();
    table.classList.toggle('full', mode.value === 'full');
    const legend = document.querySelector('#legend');
    legend.replaceChildren();
    for (const [label, color] of [...legends[b], ['色分け対象外', '#ffffff']]) {
        const item = node('span', '');
        const swatch = node('span', '', 'swatch');
        swatch.style.backgroundColor = color;
        item.append(swatch, document.createTextNode(label));
        legend.append(item);
    }
    for (let g = 1; g <= 18; g++) table.append(node('span', g, 'group'));
    for (const [r, label] of [[6, '57–71'], [7, '89–103']]) {
        const p = node('div', label, 'placeholder');
        p.style.gridArea = `${r+1} / 3`;
        table.append(p);
    }
    for (const e of elements) {
        const d = e.bl[b];
        const cell = node('button', '', 'element');
        cell.type = 'button';
        cell.style.gridArea = `${e.row+1} / ${e.col}`;
        cell.style.backgroundColor = d.color;
        cell.setAttribute('aria-label', `${e.n} ${e.symbol}`);
        cell.setAttribute('aria-pressed', String(e.n === selected));
        cell.classList.toggle('selected', e.n === selected);
        cell.append(node('span', e.n, 'number'), node('span', e.symbol, 'symbol'));
        if (mode.value === 'full') {
            cell.append(node('span', d.mass ?? '—', 'mass'));
            for (const [key, value, color] of d.lines) {
                const line = node('span', '', 'energy');
                line.style.backgroundColor = color;
                line.append(node('span', key), node('span', value));
                cell.append(line);
            }
        }
        cell.onclick = () => {
            selected = e.n;
            for (const btn of table.querySelectorAll('button')) {
                btn.classList.toggle('selected', btn === cell);
                btn.setAttribute('aria-pressed', String(btn === cell));
            }
            showDetail();
        };
        table.append(cell);
    }
    document.querySelector('#refs').replaceChildren(node('strong', '参考（Excel原表）'),
        ...references[b].map(ref => node('div', ref)));
    showDetail();
}
// 選択した元素の吸収端・蛍光線を表示する。
function showDetail() {
    const e = elements.find(e => e.n === selected);
    const d = e.bl[bl.value];
    const panel = document.querySelector('#detail');
    const label = legends[bl.value].find(x => x[1].toLowerCase() === d.color.toLowerCase());
    panel.replaceChildren(node('h2', `${e.symbol}（${e.n}） | ${bl.value}`),
        node('p', `原子量：${d.mass ?? '原表に記載なし'} ／ ${label?.[0] ?? '色分け対象外'}`));
    if (!d.lines.length) { panel.append(node('p', '原表にエネルギー値の記載なし')); return; }
    const t = node('table', '');
    for (const [key, value, color] of d.lines) {
        const tr = node('tr', '');
        tr.style.backgroundColor = color;
        tr.append(node('th', key), node('td', `${value} eV`));
        t.append(tr);
    }
    panel.append(t);
    // 元素に関連する測定事例を表示する（試作ではCuのみ）。
    if (e.symbol === 'Cu') {
        const related = node('section', '', 'related-cases');
        const link = node('a', '銅（Cu）の価数を調べる ›');
        link.href = '../cases/cu-valence.html';
        related.append(node('h3', '関連する測定事例'), link);
        panel.append(related);
    }
}
bl.onchange = render;
mode.onchange = render;
render();
