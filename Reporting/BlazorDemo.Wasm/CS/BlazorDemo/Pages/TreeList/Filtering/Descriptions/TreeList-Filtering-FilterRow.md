The DevExpress Blazor TreeList ships with optimized data filtering options, allowing users to filter tree list data as needs dictate. Enable the [ShowFilterRow](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.ShowFilterRow) property to activate our fully integrated TreeList Filter Row. The Filter Row displays in-place editors and operator selectors for all data columns. When users enter a filter value or change a filter operator, the TreeList generates a filter condition and applies it to the corresponding column.

You can customize filter row appearance/behavior for all/individual columns. This demo includes the following customizations:

* The **Task** column updates the column [filter as you type](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.FilterRowBindValueMode).
* The **Task** column's initial filter [operator](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeListDataColumn.FilterRowOperatorType)/[value](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeListDataColumn.FilterRowValue) is set to `Contains`/`Product`.
* The **Progress** column displays a [custom filter editor](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeListDataColumn.FilterRowCellTemplate) with predefined filter options.
* **Assigned To** and **Priority** columns [display values from external collections](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeListDataColumn.EditSettings) (in both data rows and the filter row).
* The **Filter Row Operator Selectors** option toggles [selector menu visibility](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.FilterRowOperatorSelectorDisplayMode).
* The **Display Nodes** toolbar item allows you to apply different [filter modes](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.FilterTreeMode).
