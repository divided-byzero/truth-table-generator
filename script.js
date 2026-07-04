const modal = document.getElementById("infoModal");
const infoBtn = document.getElementById("infoBtn");
const closeBtn = document.querySelector(".close-btn");

infoBtn.onclick = () => { modal.style.display = "flex"; }

closeBtn.onclick = () => { modal.style.display = "none"; }

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

const generateBtn = document.getElementById("generateBtn");
const inputField = document.getElementById("logicInput");
const tableContainer = document.getElementById("tableContainer");

generateBtn.addEventListener("click", generateTable);

inputField.addEventListener("keypress", function (event) {
    if (event.key === "Enter") generateTable();
});

function generateTable() {
    let expression = inputField.value.toUpperCase();

    let tempExpression = expression.replace(/\b(AND|OR|NOT)\b/g, '');
    const variables = [...new Set(tempExpression.match(/[A-Z]/g))].sort();

    if (!variables || variables.length === 0) {
        tableContainer.innerHTML = "<p style='color:red;'>Please enter at least one variable (e.g., A).</p>";
        return;
    }

    const numRows = Math.pow(2, variables.length);
    let html = '<table><tr>';

    variables.forEach(v => { html += `<th>${v}</th>`; });
    html += `<th>Output</th></tr>`;

    for (let i = 0; i < numRows; i++) {
        html += '<tr>';
        let rowValues = {};

        for (let j = 0; j < variables.length; j++) {
            const val = (i & (1 << (variables.length - 1 - j))) ? 1 : 0;
            rowValues[variables[j]] = val;
            html += `<td>${val}</td>`;
        }

        let evalString = expression;

        evalString = evalString.replace(/AND/g, '&&');
        evalString = evalString.replace(/OR/g, '||');
        evalString = evalString.replace(/NOT/g, '!');

        variables.forEach(v => {
            const regex = new RegExp(`\\b${v}\\b`, 'g');
            evalString = evalString.replace(regex, rowValues[v]);
        });

        try {
            const func = new Function('return ' + evalString);
            const result = func() ? 1 : 0;
            html += `<td class="result-col">${result}</td>`;
        } catch (e) {
            html += `<td class="result-col" style="color:red;">Error</td>`;
        }

        html += '</tr>';
    }
    html += '</table>';
    tableContainer.innerHTML = html;
}