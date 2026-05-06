let width = 100;

function addToWidth() {
    width += 10;
    let widthElement = document.querySelector('.js-width-div');
    widthElement.innerHTML = `<div class="width" style="width: ${width}px;">${width}px</div>`;
}

let height = 100;

function addToHeight() {
    height += 10;
    let heightElement = document.querySelector('.js-height-div');
    heightElement.innerHTML = `<div class="height" style="height: ${height}px;">${height}px</div>`;
}