"use strict";
(() => {
    function addButton(text, hint, url) {
        const site = parent && parent.Site;
        if (parent && site) {
            const func = site.addButtonToNavLinksArea;
            if (func)
                func(text, hint, url);
            return;
        }
        onDomReady(() => {
            const demoWrapper = document.querySelector(".demo-wrapper");
            if (!demoWrapper)
                return;
            const buttonElement = document.createElement("div");
            buttonElement.id = "demoshell-report-designer-button";
            demoWrapper.appendChild(buttonElement);
            new DevExpress.ui.dxButton(buttonElement, {
                text: text,
                hint: hint,
                type: "default",
                onClick: () => {
                    location.href = url;
                }
            });
        });
    }
    function onDomReady(fn) {
        if (document.readyState !== "loading")
            fn();
        else
            document.addEventListener("DOMContentLoaded", fn);
    }
    function addDesignerButton(url) {
        addButton("REPORT DESIGNER", "Customize the report on the client side using the in-browser Report Designer", url);
    }
    function addViewerButton(url) {
        addButton("VIEWER", "Show WebDocument Viewer", url);
    }
    function appendQueryString(url, bag) {
        const query = new URLSearchParams(Object.entries(bag).map(([key, value]) => [key, String(value)])).toString();
        return url + (url.indexOf("?") > -1 ? "&" : "?") + query;
    }
    window.addReportDesignerButton = (designerUrl) => {
        addDesignerButton(designerUrl);
    };
    window.addReportDesignerViewerToggleButton = (demoUrl) => {
        const isDesigner = location.search.indexOf("ShowDesigner") > -1;
        if (isDesigner) {
            addViewerButton(demoUrl);
        }
        else {
            addDesignerButton(appendQueryString(demoUrl, { ShowDesigner: 1 }));
        }
    };
})();
