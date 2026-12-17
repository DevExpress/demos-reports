"use strict";
const DYNAMIC_REPORTDESIGNER_STYLES_ID = "dynamic-reportdesigner-styles";
const MODIFIED_REPORTDESIGNER_STYLES_ID = "modified-reportdesigner-styles";
const DYNAMIC_DEVEXTREME_STYLES_ID = "dynamic-devextreme-styles";
const MODIFIED_DEVEXTREME_STYLES_ID = "modified-devextreme-styles";
;
const defineColorSchemeCustomization = () => {
    const Native = DevExpress.Analytics.Serializer.Native;
    class DataHelper extends Native.BaseEmptyModel {
        static colorsScheme = {
            "light": {
                "@color1": "#FFFFFF",
                "@color2": "#F5F5F5",
                "@color3": "#E6E6E6",
                "@color4": "#DDDDDD",
                "@color5": "#FFFFFF",
                "@color6": "#606060",
                "@color7": "#525252",
                "@color8": "#333333",
                "@color9": "#337AB7"
            },
            "dark": {
                "@color1": "#343434",
                "@color2": "#2A2A2A",
                "@color3": "#444444",
                "@color4": "#4D4D4D",
                "@color5": "#575757",
                "@color6": "#B1B1B1",
                "@color7": "#C8C8C8",
                "@color8": "#DEDEDE",
                "@color9": "#1CA8DD"
            },
            "softblue": {
                "@color1": "#FFFFFF",
                "@color2": "#FAFAFA",
                "@color3": "#F5F5F5",
                "@color4": "#DEE1E3",
                "@color5": "#F5F5F5",
                "@color6": "#6688A5",
                "@color7": "#386086",
                "@color8": "#333333",
                "@color9": "#7AB8EB"
            },
            "darkmoon": {
                "@color1": "#465672",
                "@color2": "#42516C",
                "@color3": "#4E607F",
                "@color4": "#596980",
                "@color5": "#4E607F",
                "@color6": "#8E9CB1",
                "@color7": "#D8DDE4",
                "@color8": "#FFFFFF",
                "@color9": "#3DEBD3"
            },
            "darkviolet": {
                "@color1": "#1F1F2B",
                "@color2": "#17171F",
                "@color3": "#353540",
                "@color4": "#414152",
                "@color5": "#353540",
                "@color6": "#9DA3AE",
                "@color7": "#CFD1D6",
                "@color8": "#FFFFFF",
                "@color9": "#9C63FF"
            },
            "greenmist": {
                "@color1": "#F5F5F5",
                "@color2": "#EBEBEB",
                "@color3": "#E3E3E3",
                "@color4": "#DEDEDE",
                "@color5": "#E3E3E3",
                "@color6": "#59737B",
                "@color7": "#405B62",
                "@color8": "#28484F",
                "@color9": "#3CBAB2"
            },
            "carmine": {
                "@color1": "#FFFFFF",
                "@color2": "#FAFAFA",
                "@color3": "#F5F5F5",
                "@color4": "#DEE1E3",
                "@color5": "#F0F3F5",
                "@color6": "#5B5D5F",
                "@color7": "#5B5D5F",
                "@color8": "#333333",
                "@color9": "#F05B41"
            }
        };
        static colorNames = Object.keys(DataHelper.colorsScheme["light"]);
        static generic_devExtreme_themes = [
            { themeId: 1, name: "generic", colorScheme: "light", text: "Light", group: "Generic" },
            { themeId: 2, name: "generic", colorScheme: "dark", text: "Dark", group: "Generic" },
            { themeId: 13, name: "generic", colorScheme: "carmine", text: "Carmine", group: "Generic" },
            { themeId: 14, name: "generic", colorScheme: "darkmoon", text: "Dark Moon", group: "Generic" },
            { themeId: 15, name: "generic", colorScheme: "softblue", text: "Soft Blue", group: "Generic" },
            { themeId: 16, name: "generic", colorScheme: "darkviolet", text: "Dark Violet", group: "Generic" },
            { themeId: 17, name: "generic", colorScheme: "greenmist", text: "Green Mist", group: "Generic" },
        ];
        static generic_devExtreme_metadata = {
            color1: {
                "Name": "50. Background color",
                "Key": "@base-bg",
            },
            color3: {
                "Name": "70. Border color",
                "Key": "@base-border-color",
            },
            color8: {
                "Name": "10. Text color",
                "Key": "@base-text-color",
            },
            color9: {
                "Name": "60. Accent color",
                "Key": "@base-accent",
            }
        };
        selectedThemeId = 1;
        constructor() {
            super();
            this.assignProperty("currentColorScheme", DevExpress.ui.themes.current().split(".")[1]);
        }
        getColor(color) {
            const colorsScheme = DataHelper.colorsScheme[this.currentColorScheme] || DataHelper.colorsScheme["light"];
            return colorsScheme[color];
        }
        modifiedMetaData() {
            const data = [];
            let isAccentAdd = false;
            Object.values(DataHelper.generic_devExtreme_metadata).forEach((group) => {
                if (group.isModified) {
                    if (!isAccentAdd || group.Key !== "@base-accent") {
                        data.push({ key: group.Key, value: group.Value });
                    }
                    if (group.Key === "@base-accent")
                        isAccentAdd = true;
                }
            });
            return data;
        }
        resetDevExtremeMetaData() {
            Object.values(DataHelper.generic_devExtreme_metadata).forEach((elem) => {
                delete elem.Value;
                delete elem.isModified;
            });
        }
    }
    class CssTemplateLoader {
        #cssBeautifier = { beautify: css_beautify };
        #dataHelper;
        #metadataVersion = DevExpress.VERSION || "18.2.1";
        constructor(dataHelper) {
            this.#dataHelper = dataHelper;
        }
        createReportingStyles(colorScheme, colors) {
            return DevExpress.Analytics.Internal.formatUnicorn(STYLE_TEMPLATES[colorScheme], ...colors);
        }
        async applyInlineStyles(dinamicCss, theme, colorScheme, changeTheme) {
            try {
                await this.load(theme, colorScheme, changeTheme);
            }
            catch (error) {
                console.error("Failed to compile the DevExtreme theme styles");
                return;
            }
            this.createDynamicStyles(dinamicCss, changeTheme ? DYNAMIC_REPORTDESIGNER_STYLES_ID : MODIFIED_REPORTDESIGNER_STYLES_ID, "body");
        }
        async load(theme, colorScheme, changeTheme) {
            const variables = this.#dataHelper.modifiedMetaData();
            const modifyVars = {};
            variables.forEach((group) => {
                modifyVars[group.key.replace("@", "")] = group.value;
            });
            const lesspromises = [];
            if (changeTheme || variables.length) {
                lesspromises.push(this._loadLess(theme, colorScheme));
            }
            const allLess = await Promise.all(lesspromises);
            const allCss = await Promise.all(allLess.map((less) => this.compileLess(less, modifyVars)));
            const inlineCss = allCss.join("");
            this.createDynamicStyles(inlineCss, changeTheme ? DYNAMIC_DEVEXTREME_STYLES_ID : MODIFIED_DEVEXTREME_STYLES_ID, "head");
            return inlineCss;
        }
        async compileLess(less, modifyVars) {
            const output = await window.less.render(less, {
                modifyVars: modifyVars,
                math: 'always',
                logLevel: 2 // Errors only (suppress warnings)
            });
            return output.css;
        }
        _loadLess(theme, colorScheme, customCallback = false) {
            const themeName = (theme ? theme + "-" : "");
            return this._loadLessByFileName(LESS_RESOURCE_PATH + "theme-builder-" + themeName + colorScheme + ".less.js", customCallback ? colorScheme.replace(/-/g, "") : "");
        }
        _loadLessByFileName(fileName, subname) {
            return new Promise((resolve) => {
                const callbackName = "lessTemplateLoadedCallback" + subname;
                const script = document.createElement("script");
                window[callbackName] = (less) => {
                    delete window[callbackName];
                    script.remove();
                    resolve(less);
                };
                script.src = fileName;
                script.async = true;
                document.head.appendChild(script);
            });
        }
        _makeInfoHeader() {
            const generatedBy = "* Generated by the DevExpress Reporting Demo";
            const link = "* " + window.location.origin + window.location.pathname;
            return ["/**", generatedBy, link, "*/"].join("\n");
        }
        createDynamicStyles(css, id, position) {
            document.getElementById(id)?.remove();
            const style = document.createElement("style");
            style.type = "text/css";
            style.id = id;
            style.textContent = css;
            (position === "head" ? document.head : document.body).appendChild(style);
        }
        _getModifiedCss(id) {
            let css = this._makeInfoHeader();
            css += document.getElementById(id)?.innerHTML ?? "";
            css = this.#cssBeautifier.beautify(css);
            return css;
        }
        _getBuildDate() {
            return DevExpress.localization.date.format(new Date(), "M/d/yyyy");
        }
        _getModifiedMeta() {
            let items = "";
            const themeId = "\"themeId\": \"" + this.#dataHelper.selectedThemeId + "\"", date = "\"date\": \"" + this._getBuildDate() + "\"", hue = "\"hue\": null", version = "\"version\": \"" + this.#metadataVersion + "\"";
            if (this.#dataHelper.modifiedMetaData().length)
                items = "\"items\": [" + this.#dataHelper.modifiedMetaData()
                    .map(x => JSON.stringify(x))
                    .join(",\n") + "]";
            return "{" + [version, date, themeId, hue, items].join(",\n") + "}";
        }
    }
    class ColorSchemeGridModel extends Native.BaseEmptyModel {
        dataHelper;
        static colorBoxEditor = { header: "dx-theme-colorbox" };
        /*
         * Captions for the DataHelper.colorNames variables, in the same order.
         */
        static displayNames = [
            "Background Color 1",
            "Background Color 2",
            "Background Color 3",
            "Hover State Color",
            "Secondary Icon Color",
            "Primary Icon Color",
            "Active State Color",
            "Text Color",
            "Accent Color"
        ];
        actions = [];
        isResetting = false;
        constructor(dataHelper, onChanged) {
            super();
            this.dataHelper = dataHelper;
            this.getInfo().forEach(info => {
                this.assignProperty(info.propertyName, info.defaultVal);
                this.addDisposable(DevExpress.Analytics.Internal.subscribeProperty(this, info.propertyName, (value) => {
                    if (this.isResetting)
                        return;
                    if (info.subcribeDevextreame) {
                        DataHelper.generic_devExtreme_metadata[info.propertyName].Value = value;
                        DataHelper.generic_devExtreme_metadata[info.propertyName].isModified = true;
                    }
                    onChanged();
                }));
            });
            this.actions.push({ action: (property) => this.resetValue(property), title: "Reset", visible: () => true });
        }
        getInfo() {
            return DataHelper.colorNames.map((colorName, index) => {
                const name = colorName.substring(1);
                const subcribeDevextreame = !!DataHelper.generic_devExtreme_metadata[name];
                return {
                    propertyName: name,
                    modelName: colorName,
                    displayName: ColorSchemeGridModel.displayNames[index] || name,
                    subcribeDevextreame: subcribeDevextreame,
                    defaultVal: this.dataHelper.getColor(colorName),
                    editor: ColorSchemeGridModel.colorBoxEditor
                };
            });
        }
        getInfoPropertyDependencies() {
            return [Native.subscribableProperty(this.dataHelper, ["currentColorScheme"])];
        }
        getColorValues() {
            return this.getInfo().map(info => this.getPropertyValue(info.propertyName));
        }
        getPropertyDefaultValue(name) {
            const info = this.getInfo().filter(info => info.propertyName === name)[0];
            return info && info.defaultVal;
        }
        isPropertyModified(name) {
            return this.getPropertyDefaultValue(name) !== this.getPropertyValue(name);
        }
        isAnyPropertyModified() {
            return this.getInfo().some(info => this.isPropertyModified(info.propertyName));
        }
        getModifiedPropertyDependencies(propertyName) {
            return [
                Native.subscribableProperty(this, [propertyName]),
                ...this.getInfoPropertyDependencies()
            ];
        }
        getPropertyValue(name) {
            return this[name];
        }
        getActionClassName(propertyName) {
            return this.isPropertyModified(propertyName) ? "dxrd-editormenu-modified" : "";
        }
        getActionsPropertyDependencies(propertyName) {
            return this.getModifiedPropertyDependencies(propertyName);
        }
        resetValue(propertyName) {
            this[propertyName] = this.getPropertyDefaultValue(propertyName);
        }
        resetAll() {
            this.isResetting = true;
            this.getInfo().forEach(info => this.resetValue(info.propertyName));
            this.isResetting = false;
        }
    }
    class ColorSchemeTab extends Native.BaseRenderingModel {
        dataHelper;
        cssTemplateLoader;
        popupService = new DevExpress.Analytics.Internal.PopupService();
        propertyGrid;
        constructor(dataHelper, cssTemplateLoader) {
            super();
            this.dataHelper = dataHelper;
            this.cssTemplateLoader = cssTemplateLoader;
            this.assignProperty("gridModel", this.createGridModel());
            this.assignProperty("cssPopupVisible", false);
            this.assignDerivedProperty("isEditorsModified", () => this.gridModel.isAnyPropertyModified(), () => [
                Native.subscribableProperty(this, ["gridModel"]),
                Native.subscribableProperty(this.gridModel, this.gridModel.getInfo().map(info => info.propertyName))
            ]);
            const gridModelAccessor = Native.createDerivedAccessor(() => this.gridModel, () => [Native.subscribableProperty(this, ["gridModel"])]);
            this.propertyGrid = new DevExpress.Analytics.Widgets.ObjectProperties(gridModelAccessor, {
                rootContext: {},
                popupService: this.popupService
            });
            this.addDisposable(this.propertyGrid, this.popupService, () => this.gridModel.dispose());
        }
        createViewModel() {
            const colorSchemeSource = {
                dataSource: new DevExpress.data.DataSource({
                    store: DataHelper.generic_devExtreme_themes,
                    key: "colorScheme"
                }),
                valueExpr: 'colorScheme',
                value: this.dataHelper.currentColorScheme,
                dropDownOptions: {
                    container: ".dx-designer-viewport"
                },
                displayExpr: 'text',
                itemTemplate: 'item',
                deferRendering: false,
                onValueChanged: this.onColorSchemeValueChanged
            };
            const tabPanelItems = [
                this.createCssPopupTab("Reporting Styles", "dx-colorScheme-tab-item"),
                this.createCssPopupTab("DevExtreme Widgets Styles", "dx-colorScheme-tab-item"),
                this.createCssPopupTab("Theme Builder Metadata", "dx-colorScheme-dxMeta")
            ];
            return Native.createViewModelGenerator(super.createViewModel())
                .generateProperty("propertyGrid", this.propertyGrid.getViewModel())
                .generateProperty("popupService", this.popupService.getViewModel())
                .generateProperty("rtl", !!DevExpress.config().rtlEnabled)
                .generateProperty("colorSchemeSource", colorSchemeSource, true)
                .generateProperty("isEditorsModified", this.isEditorsModified)
                .generateProperty("cssPopupVisible", this.cssPopupVisible)
                .generateProperty("tabPanelItems", tabPanelItems, true)
                .generateProperty("saveCSSAs", () => this.saveCSSAs())
                .generateProperty("showCSSPopup", () => this.showCSSPopup())
                .generateProperty("hideCSSPopup", () => { this.cssPopupVisible = false; })
                .generateProperty("resetEditors", () => { this.resetEditors(); })
                .getViewModel();
        }
        updateViewModel(args) {
            const viewModel = this.getViewModel();
            if (args.propertyName === "isEditorsModified")
                viewModel.isEditorsModified = this.isEditorsModified;
            else if (args.propertyName === "cssPopupVisible")
                viewModel.cssPopupVisible = this.cssPopupVisible;
        }
        createCssPopupTab(title, templateName) {
            return Native.createViewModelGenerator()
                .generateProperty("title", title, true)
                .generateProperty("templateName", templateName, true)
                .generateProperty("text", "")
                .getViewModel();
        }
        createGridModel() {
            return new ColorSchemeGridModel(this.dataHelper, () => { void this.generateDynamicCss(); });
        }
        getCustomConfirmOptions(title, message) {
            return {
                title: title,
                messageHtml: "<div class='color-scheme-popup-message-text'>" + message + "</div>",
                buttons: [{
                        text: "Yes",
                        onClick: () => true
                    }, {
                        text: "No",
                        onClick: () => false
                    }],
                popupOptions: {
                    container: ".dx-designer-viewport"
                },
            };
        }
        ;
        onColorSchemeValueChanged = (data) => {
            if (!data.event)
                return;
            const selectedItem = data.component.option('selectedItem');
            const changeColor = () => {
                this.dataHelper.selectedThemeId = selectedItem.themeId;
                this.dataHelper.currentColorScheme = data.value;
                const previousGridModel = this.gridModel;
                this.gridModel = this.createGridModel();
                previousGridModel.dispose();
                this.dataHelper.resetDevExtremeMetaData();
                void this.generateDynamicCss(true);
            };
            if (this.isEditorsModified) {
                return DevExpress
                    .ui
                    .dialog
                    .custom(this.getCustomConfirmOptions("Change Color Scheme", "Are you sure you want to change the base color scheme?<br />All customization will be lost."))
                    .show()
                    .done((dialogResult) => {
                    if (dialogResult) {
                        changeColor();
                    }
                    else {
                        data.component.option('value', data.previousValue);
                    }
                });
            }
            else {
                changeColor();
            }
        };
        async generateDynamicCss(changeTheme = false) {
            showLoadPanel();
            try {
                document.getElementById(MODIFIED_REPORTDESIGNER_STYLES_ID)?.remove();
                document.getElementById(MODIFIED_DEVEXTREME_STYLES_ID)?.remove();
                const gridModel = this.gridModel;
                if (!changeTheme && !gridModel.isAnyPropertyModified())
                    return;
                const colorScheme = this.dataHelper.currentColorScheme;
                const dynamicCss = this.cssTemplateLoader.createReportingStyles(colorScheme, gridModel.getColorValues());
                await this.cssTemplateLoader.applyInlineStyles(dynamicCss, "generic", colorScheme, changeTheme);
            }
            catch (error) {
                console.error("Failed to generate the Reporting styles");
            }
            finally {
                hideLoadPanel();
            }
        }
        saveCSSAs() {
            const color = this.dataHelper.currentColorScheme;
            const zip = new JSZip();
            zip.file("reporting." + color + ".custom.css", this.cssTemplateLoader._getModifiedCss(MODIFIED_REPORTDESIGNER_STYLES_ID));
            zip.file("devextreme." + color + ".custom.css", this.cssTemplateLoader._getModifiedCss(MODIFIED_DEVEXTREME_STYLES_ID));
            zip.file("dx.themebuilder.metadata.json", this.cssTemplateLoader._getModifiedMeta());
            zip.generateAsync({ type: "blob" }).then((content) => {
                const fileName = [color, "customization", "zip"].join(".");
                DevExpress.clientExporter.fileSaver._saveBlobAs(fileName, "ZIP", content);
            });
        }
        resetEditors() {
            return DevExpress.ui.dialog.custom(this.getCustomConfirmOptions("Reset Changes", "Are you sure you want to reset all changes?")).show().done((dialogResult) => {
                if (dialogResult) {
                    this.gridModel.resetAll();
                    this.dataHelper.resetDevExtremeMetaData();
                    void this.generateDynamicCss(true);
                }
            });
        }
        showCSSPopup() {
            const [reportingStyles, devExtremeStyles, themeBuilderMetadata] = this.getViewModel().tabPanelItems;
            reportingStyles.text = this.cssTemplateLoader._getModifiedCss(MODIFIED_REPORTDESIGNER_STYLES_ID);
            devExtremeStyles.text = this.cssTemplateLoader._getModifiedCss(MODIFIED_DEVEXTREME_STYLES_ID);
            themeBuilderMetadata.text = this.cssTemplateLoader._getModifiedMeta();
            this.cssPopupVisible = true;
        }
    }
    return (part) => {
        const dataHelper = new DataHelper();
        const cssTemplateLoader = new CssTemplateLoader(dataHelper);
        const colorSchemeTab = new ColorSchemeTab(dataHelper, cssTemplateLoader);
        const tabInfo = new DevExpress.Analytics.Utils.TabInfo({
            text: "Color Scheme Customization",
            template: "dx-colorScheme-tab",
            model: colorSchemeTab,
            imageClassName: "colorScheme",
            imageTemplateName: "dx-theme-icon-palette"
        });
        const tabPanel = Native.resolveModel(part.viewModel);
        tabPanel.addTab(tabInfo);
        tabPanel.selectTab({ model: tabInfo });
    };
};
let _customizeRightPanel;
const customizeRightPanel = (part) => {
    _customizeRightPanel = _customizeRightPanel || defineColorSchemeCustomization();
    _customizeRightPanel(part);
};
const customizeDesignerElements = (sender, args) => {
    customizeRightPanel(args.GetById(DevExpress.Reporting.Designer.Utils.ReportDesignerElements.RightPanel));
};
const customizeViewerElements = (sender, args) => {
    customizeRightPanel(args.GetById(DevExpress.Reporting.Viewer.PreviewElements.RightPanel));
};
