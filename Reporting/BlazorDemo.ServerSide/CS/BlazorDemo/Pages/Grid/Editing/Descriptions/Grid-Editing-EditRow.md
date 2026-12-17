The DevExpress Blazor Grid allows users to edit row data using inline cell editors. Our Blazor Grid component automatically generates and configures cell editors for individual columns based on associated data types.

The grid in this demo displays built-in command buttons designed to add, edit, and delete records. You can also start editing a row with a double-click.

To activate inline row editing:

1. Declare a [DxGridCommandColumn](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGridCommandColumn) object in the [Columns](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.Columns) template. This column displays predefined **New**, **Edit**, **Save**, **Cancel**, and **Delete** command buttons.
2. Set the [EditMode](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.EditMode) property to `EditRow`.
3. Handle the following events to make final data changes, check access permissions, post changes to the underlying data source, and reload Grid data:
    * [EditModelSaving](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.EditModelSaving) — Fires when a user saves the edited row and validation passes.
    * [DataItemDeleting](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.DataItemDeleting) — Fires when a user confirms the delete operation in the delete confirmation dialog.
4. Specify the [KeyFieldName](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.KeyFieldName) or [KeyFieldNames](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.KeyFieldNames) property. If not set, the Grid uses standard [.NET value equality comparison](https://docs.microsoft.com/en-us/dotnet/csharp/programming-guide/statements-expressions-operators/equality-comparisons) to identify data items.
5. (Optional) Handle the [CustomizeEditModel](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.CustomizeEditModel) event to initialize an edit model for new data rows.
6. (Optional) Handle the [RowDoubleClick](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxGrid.RowDoubleClick) event to start editing a row when users double-click it.
