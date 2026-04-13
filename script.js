function generate() {
    const color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    document.getElementById('box').style.background = color;
    document.getElementById('code').textContent = color.toUpperCase();
}
function copy() {
    const code = document.getElementById('code').textContent;
    navigator.clipboard.writeText(code);
    alert('Nusxa olindi: ' + code);
}
generate();