const r = require('raylib');



const setup = () => {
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
        startSwatchColor: { r: 248, g: 158, b: 198, a: 255 },
        endSwatchColor: { r: 248, g: 158, b: 198, a: 255 }
    };

    const COLORS = [r.RED, r.BLUE, r.GREEN, r.YELLOW, r.PINK, r.PURPLE, r.ORANGE, r.WHITE, r.BLACK];

    r.SetTraceLogLevel(r.LOG_NONE);
    r.SetTargetFPS(screen.FPS);
    r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, "Gradient Tool");
    return { screen, colorPreviewRectSize, previewColors, COLORS };
};

const running = () => {
    return !r.WindowShouldClose();
};

const drawPalleteSwatches = ({ x, y, color }) => {
    r.DrawRectangleRounded({ x, y, width: 65, height: 65 }, 0.2, 100, color);
    r.DrawRectangleRoundedLines({ x, y, width: 65, height: 65 }, 0.2, 100, 2, r.GRAY);
};

const draw = (world) => {
    let x = 0;
    const gap = 20;
    const colorToPreview = world.previewColors;

    r.ClearBackground(world.screen.bg);
    r.DrawRectangleRounded(world.colorPreviewRectSize.startSwatch, 0.2, 150, colorToPreview.startSwatchColor);
    r.DrawRectangleRounded(world.colorPreviewRectSize.endSwatch, 0.2, 150, colorToPreview.endSwatchColor);

    for (let i = 1; i <= world.COLORS.length; i++) {
        drawPalleteSwatches({ x: x + gap, y: 300, color: world.COLORS[i - 1] });
        x = i * (65 + gap);
    }
    x = 0;
    r.EndDrawing();
};

const update = () => {

    const mousePositon = r.GetMousePosition();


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