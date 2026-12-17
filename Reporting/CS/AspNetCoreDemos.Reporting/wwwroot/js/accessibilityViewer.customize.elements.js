"use strict";
const docURL = 'https://docs.devexpress.com/XtraReports/402561/web-reporting/accessibility';
const accessibilityCheckerURL = new URL("http://wave.webaim.org/report");
accessibilityCheckerURL.hash = `/${location.href}`;
const defaultFontSize = parseInt(window.getComputedStyle(document.documentElement).getPropertyValue('font-size')) / 16 * 100;
class AccessibilityConfiguration extends DevExpress.Analytics.Serializer.Native.BaseRenderingModel {
    fonts = [
        {
            icon: 'shrinkfont',
            size: 100,
            hint: 'Standard font'
        },
        {
            icon: 'fontsize',
            size: 125,
            hint: 'Increased font'
        },
        {
            icon: 'growfont',
            size: 150,
            hint: 'Large font'
        },
        {
            icon: 'growfont',
            size: 175,
            hint: 'Large font'
        },
        {
            icon: 'growfont',
            size: 200,
            hint: 'Large font'
        }
    ].map(x => ({
        ...x,
        click: () => {
            this.zoom = x.size;
        }
    }));
    constructor() {
        super();
        this.assignProperty('exploreFeatures', true);
        this.assignProperty('isContrast', false);
        this.assignProperty('zoom', defaultFontSize);
    }
    get minWidthTabPanel() {
        return this.exploreFeatures ? (340 + 400) : 400;
    }
    createViewModel() {
        const exploreFeaturesTab = DevExpress.Analytics.Serializer.Native.createViewModelGenerator()
            .generateProperty('visible', true)
            .generateProperty('active', this.exploreFeatures)
            .generateProperty('action', () => { this.exploreFeatures = !this.exploreFeatures; })
            .getViewModel();
        return DevExpress.Analytics.Serializer.Native.createViewModelGenerator(super.createViewModel())
            .generateProperty('fonts', this.fonts, true)
            .generateProperty('exploreFeaturesTab', exploreFeaturesTab, true)
            .generateProperty('exploreFeatures', this.exploreFeatures)
            .generateProperty('isContrast', this.isContrast)
            .generateProperty('zoom', this.zoom)
            .generateProperty('minWidthTabPanel', this.minWidthTabPanel)
            .generateProperty('applyChanges', applyChanges)
            .generateProperty('closeExploreFeatures', () => { this.exploreFeatures = false; })
            .generateProperty('contrastChanged', (e) => { this.isContrast = !!e.value; })
            .generateProperty('showDoc', () => {
            window.open(docURL, '_blank');
        })
            .generateProperty('showWave', () => {
            window.open(accessibilityCheckerURL, '_blank');
        })
            .getViewModel();
    }
    updateViewModel(args) {
        const viewModel = this.getViewModel();
        if (args.propertyName === 'exploreFeatures') {
            viewModel.exploreFeatures = this.exploreFeatures;
            viewModel.exploreFeaturesTab.active = this.exploreFeatures;
            viewModel.minWidthTabPanel = this.minWidthTabPanel;
        }
        else if (args.propertyName === 'isContrast') {
            viewModel.isContrast = this.isContrast;
        }
        else if (args.propertyName === 'zoom') {
            viewModel.zoom = this.zoom;
        }
    }
}
const configuration = new AccessibilityConfiguration();
function initializeArgsData(isContrast, zoom, exploreFeatures) {
    configuration.isContrast = isContrast;
    configuration.zoom = zoom === 0 ? defaultFontSize : zoom;
    configuration.exploreFeatures = exploreFeatures;
    if (configuration.zoom && configuration.zoom !== defaultFontSize) {
        document.documentElement.style.fontSize = (configuration.zoom / 100 * 16).toString() + "px";
    }
}
function applyChanges() {
    const searchParams = new URLSearchParams(window.location.search);
    ['exploreFeatures', 'isContrast', 'zoom'].forEach(key => {
        searchParams.set(key, String(configuration[key]));
    });
    window.location.search = searchParams.toString();
}
const customizeElements = (s, e) => {
    const panel = e.GetById('dxrd-right-panel-template-base');
    panel.templateName = 'dxrd-right-panel-template-base-customized';
    const tabPanel = panel.viewModel.getModel();
    const updateTabPanelWidth = () => {
        const zoom = configuration.zoom / 100;
        const oldWidth = tabPanel.width || 340 * zoom;
        const maxWidth = 1000;
        if (configuration.exploreFeatures)
            tabPanel.width = Math.min(maxWidth, oldWidth + (400 * zoom));
        else if (oldWidth >= 740)
            tabPanel.width = oldWidth - (400 * zoom);
    };
    configuration.addDisposable(DevExpress.Analytics.Internal.subscribeProperty(configuration, 'exploreFeatures', updateTabPanelWidth));
    updateTabPanelWidth();
    panel.model.getViewModel().exploreFeaturesProperties = configuration.getViewModel();
    configuration.addDisposable(DevExpress.Analytics.Internal.subscribeProperties(configuration, ['zoom', 'isContrast'], () => setTimeout(applyChanges)));
};
