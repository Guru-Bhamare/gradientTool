const r = require('raylib');
const { swatch } = require('./constants');

const interpolationCount = 700;


const setup = () => {

    const swatches = [];
    const selectedPreview = 0;
    const gradientLines = [];

    const COLORS = [r.RED, r.BLUE, r.GREEN, r.YELLOW, r.PINK, r.PURPLE, r.ORANGE, r.WHITE, r.BLACK];
    const selectedColor = r.RED;

    for (let idx = 1; idx <= COLORS.length; idx++) {

        swatches.push(
            {
                x: swatch.x + swatch.gap,
                y: swatch.y,
                color: COLORS[idx - 1],
                borderColor: r.GRAY
            });

        swatch.x = idx * (swatch.width + swatch.gap);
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
    return { screen, colorPreviewRectSize, previewColors, COLORS, swatches, selectedColor, gradientLines };
};

const running = () => {
    return !r.WindowShouldClose();
};

const drawPalleteSwatches = ({ x, y, color, borderColor }) => {
    r.DrawRectangleRounded({ x, y, width: swatch.width, height: swatch.height }, swatch.roundness, swatch.segments, color);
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
    const mousePositon = r.GetMousePosition();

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
        world.gradientLines.push({ x: (i * 1) + 50, y: 400, width: 1, height: 200, color: getColour(world.previewColors, amount) });
    }

    for (const element of world.gradientLines) {
        r.DrawRectangle(element.x, element.y, element.width, element.height, element.color);
    }

    world.gradientLines.forEach(element => {
        if (r.CheckCollisionPointRec(mousePositon, { x: element.x, y: element.y, width: element.width, height: element.height })) {
            r.DrawRectangle(element.x, 400, 5, 200, r.WHITE);
            r.DrawText((element.color.r + ' ' + element.color.g + ' ' + element.color.b), mousePositon.x + 30, mousePositon.y, 3, r.BLACK);

            if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
                r.SetClipboardText(element.color.r + ' ' + element.color.g + ' ' + element.color.b);
            }
        }
    });

    world.gradientLines = [];
};
const lerp = (start, end, amount) => {
    return (start + (end - start) * amount);
};

const round = (n) => {
    return Math.round(n);
};

const getColour = (colours, amount) => {
    const firstColor = colours['startSwatchColor'];
    const secondColor = colours['endSwatchColor'];
    const result = {
        r: round(lerp(firstColor.r, secondColor.r, amount)),
        g: round(lerp(firstColor.g, secondColor.g, amount)),
        b: round(lerp(firstColor.b, secondColor.b, amount)),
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