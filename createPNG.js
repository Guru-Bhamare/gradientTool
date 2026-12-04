const r = require('raylib');

const getGradientTexture = (gradientLines) => {

    const target = r.LoadRenderTexture(800, 200);

    r.BeginTextureMode(target);
    for (const element of gradientLines) {
        r.DrawRectangle(
            element.x,
            0,
            element.width,
            element.height,
            element.color,
        );
    }

    r.EndTextureMode();
    return target;
};

module.exports = {
    getGradientTexture,
};