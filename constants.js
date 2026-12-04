const { MOUSE_BUTTON_MIDDLE } = require("raylib");

const swatch = {
    x: 0,
    y: 300,
    width: 65,
    height: 65,
    gap: 20,
    roundness: 0.2,
    segments: 100,
    borderThickness: 2,
};

const previewOne = {
    roundness: 0.2,
    segments: 150,
};

const previewTwo = {
    roundness: 0.2,
    segments: 150,
};

const exportButton = {
    x: 320,
    y: 620,
    width: 130,
    height: 50,
};

module.exports = {
    swatch,
    previewOne,
    previewTwo,
    exportButton,
};