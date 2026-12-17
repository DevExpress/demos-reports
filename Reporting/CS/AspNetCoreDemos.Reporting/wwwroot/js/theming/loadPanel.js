"use strict";
const loadPanel = new DevExpress.ui.dxLoadPanel(document.getElementById("theming_demo_load_panel"), {
    shadingColor: "rgba(0,0,0,0.4)",
    position: { of: ".report-designer-preview" },
    visible: false,
    showIndicator: true,
    showPane: true,
    shading: true,
    hideOnOutsideClick: false,
    onShowing: (e) => { e.component.option('container', '.dx-designer-viewport'); },
    container: '.report-designer-preview'
});
function showLoadPanel() {
    loadPanel.show();
}
function hideLoadPanel() {
    setTimeout(() => {
        loadPanel.hide();
    }, 1500);
}
