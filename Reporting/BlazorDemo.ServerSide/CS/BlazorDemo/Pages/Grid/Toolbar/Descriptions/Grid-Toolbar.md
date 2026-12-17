[DevExpress Blazor Grid](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid) allows you to associate/display an integrated [toolbar](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxToolbar) as business needs dictate.

To attach a toolbar to your Grid component, add the [ToolbarTemplate](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.ToolbarTemplate) to the Grid component's markup. This template adds all necessary styles automatically. In the template, add a [DxToolbar](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxToolbar) component and populate it with items. The following predefined commands are available:

* [DxGridEditRowToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridEditRowToolbarItem?v=26.2)
* [DxGridDeleteRowToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridDeleteRowToolbarItem?v=26.2)
* [DxGridSaveChangesToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridSaveChangesToolbarItem?v=26.2)
* [DxGridCancelEditToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridCancelEditToolbarItem?v=26.2)
* [DxGridExportToCsvToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridExportToCsvToolbarItem?v=26.2)
* [DxGridExportToPdfToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridExportToPdfToolbarItem?v=26.2)
* [DxGridExportToXlsToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridExportToXlsToolbarItem?v=26.2)
* [DxGridExportToXlsxToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridExportToXlsxToolbarItem?v=26.2)
* [DxGridColumnChooserToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridColumnChooserToolbarItem?v=26.2)
* [DxGridFilterBuilderToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridFilterBuilderToolbarItem?v=26.2)
* [DxGridSearchBoxToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridSearchBoxToolbarItem?v=26.2)

To display custom toolbar buttons, declare a [DxToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxToolbarItem) object and handle its [Click](https://docs.devexpress.com/Blazor/DevExpress.Blazor.Base.DxToolbarItemBase.Click) event. In the handler, use the [GridToolbarTemplateContext](https://docs.devexpress.com/Blazor/DevExpress.Blazor.GridToolbarTemplateContext) object to access the Grid component APIs.

Both predefined and custom toolbar items support core toolbar functionality – you can [change item position](https://docs.devexpress.com/Blazor/DevExpress.Blazor.Base.DxToolbarItemBase.Alignment), create [button groups](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxToolbarItem#item-groups), [assign icons](https://docs.devexpress.com/Blazor/DevExpress.Blazor.Base.DxToolbarItemBase.IconCssClass), etc. Refer to the following class description for additional information and examples: [DxToolbarItem](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxToolbarItem).
