"use strict";

export const ThemeController = (function () {
    async function switchBsThemeMode(bsThemeMode) {
        document.querySelector("HTML").setAttribute("data-bs-theme", bsThemeMode);
    }

    async function storeDir(dir) {
        DemoPageHelper.setCookie("dx-isRtl", dir === "rtl");
    }

    return {
        switchBsThemeMode,
        storeDir,
    }
})();
