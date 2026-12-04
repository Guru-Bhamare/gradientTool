const r = require('raylib');
const interpolationCount = 700;


const setup = () => {

    let x = 0;
    let gap = 20;
    const swatches = [];
    const selectedPreview = 0;
    const COLORS = [r.RED, r.BLUE, r.GREEN, r.YELLOW, r.PINK, r.PURPLE, r.ORANGE, r.WHITE, r.BLACK];
    const selectedColor = r.RED;

    for (let i = 1; i <= COLORS.length; i++) {
        swatches.push({ x: x + gap, y: 300, color: COLORS[i - 1], borderColor: r.GRAY });
        x = i * (65 + gap);
    }

    const screen = {
        WIDTH: 800,
        HEIGHT: 700,
        FPS: 60,
        bg: { r: 16, g: 17, b: 24, a: 255 },
    };

    const colorPreviewRectSize = {
        startSwatch: {
            x: 50,
            y: 100,
            width: 300,
            height: 150,
        },

        endSwatch: {
            x: 400,
            y: 100,
            width: 300,
            height: 150,
        },
    };

    const previewColors = {
        startSwatchColor: r.WHITE,
        endSwatchColor: r.WHITE
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.SetTargetFPS(screen.FPS);
    r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, "Gradient Tool");
    return { screen, colorPreviewRectSize, previewColors, COLORS, swatches, selectedColor };
};

const running = () => {
    return !r.WindowShouldClose();
};

const drawPalleteSwatches = ({ x, y, color, borderColor }) => {
    r.DrawRectangleRounded({ x, y, width: 65, height: 65 }, 0.2, 100, color);
    r.DrawRectangleRoundedLines({ x, y, width: 65, height: 65 }, 0.2, 100, 2, borderColor);
};


const draw = (world) => {
    const colorToPreview = world.previewColors;

    r.ClearBackground(world.screen.bg);

    for (const swatch of world.swatches) {
        drawPalleteSwatches(swatch);
    }

    r.DrawRectangleRounded(world.colorPreviewRectSize.startSwatch, 0.2, 150, colorToPreview.startSwatchColor);
    r.DrawRectangleRounded(world.colorPreviewRectSize.endSwatch, 0.2, 150, colorToPreview.endSwatchColor);
    r.EndDrawing();
};

const update = (world) => {

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const mousePositon = r.GetMousePosition();
        const previewColorsKeys = Object.keys(world.previewColors);

        world.swatches.forEach(element => {
            if (r.CheckCollisionPointRec(mousePositon, { x: element.x, y: element.y, width: 65, height: 65 })) {
                world.selectedColor = element.color;
                world.previewColors[previewColorsKeys[world.selectedPreview]] = world.selectedColor;
                element.borderColor = r.WHITE;
            }
        });
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const mousePositon = r.GetMousePosition();
        const previewKeys = Object.keys(world.colorPreviewRectSize);

        world.swatches.forEach(element => {
            if (r.CheckCollisionPointRec(mousePositon, { x: element.x, y: element.y, width: 65, height: 65 })) {
                element.borderColor = r.WHITE;
            }
        });

        for (let i = 0; i < previewKeys.length; i++) {
            if (r.CheckCollisionPointRec(mousePositon, world.colorPreviewRectSize[previewKeys[i]])) {
                world.selectedPreview = i;
            };
        }
    }
    for (let i = 1; i <= interpolationCount; i++) {
        const amount = i / interpolationCount;
        r.DrawRectangle((i * 1) + 50, 400, 1, 200, getColour(world.previewColors, amount));
    }


};
const lerp = (start, end, amount) => {
    return (start + (end - start) * amount);
};
const getColour = (colours, amount) => {

    const firstColor = colours['startSwatchColor'];
    const secondColor = colours['endSwatchColor'];
    const result = {
        r: lerp(firstColor.r, secondColor.r, amount),
        g: lerp(firstColor.g, secondColor.g, amount),
        b: lerp(firstColor.b, secondColor.b, amount),
        a: 255,
    };
    return result;


};

const tearDown = () => {
    return r.CloseWindow();
};
module.exports = {
    setup,
    running,
    draw,
    update,
    tearDown,
};           