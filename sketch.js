const r = require('raylib');



const setup = () => {
    const screen = {
        WIDTH: 800,
        HEIGHT: 700,
        FPS: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.SetTargetFPS(screen.FPS);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, "Gradient Tool");
    return { screen };
};

const running = () => {
    return !r.WindowShouldClose();
};

const draw = () => {
    r.ClearBackground({ r: 16, g: 17, b: 24, a: 255 });
    r.EndDrawing();
};

const update = () => {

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