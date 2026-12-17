In default [EditMode](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.EditMode), the DevExpress Blazor TreeList allows users to edit row data using inline cell editors. Our Blazor TreeList component automatically generates and configures cell editors for individual columns based on associated data types.

The TreeList in this demo displays built-in command buttons designed to add, edit, and delete records. You can also start editing a row with a double-click.

To activate inline row editing:

1. Declare a [DxTreeListCommandColumn](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeListCommandColumn) object in the [Columns](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.Columns) template. This column displays predefined **New**, **Edit**, **Save**, **Cancel**, and **Delete** command buttons.
2. Handle the [CustomizeEditModel](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.CustomizeEditModel) event to initialize an edit model for new data rows (set predefined cell values and link new nodes to their parent).
3. Handle the following events to make final data changes, check access permissions, post changes to the underlying data source, and reload TreeList data:
    * [EditModelSaving](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.EditModelSaving) — Fires when a user saves the edited row and validation passes.
    * [DataItemDeleting](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.DataItemDeleting) — Fires when a user confirms the delete operation in the delete confirmation dialog.
4. Specify the [KeyFieldName](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.KeyFieldName) property. If not set, the TreeList uses standard [.NET value equality comparison](https://docs.microsoft.com/en-us/dotnet/csharp/programming-guide/statements-expressions-operators/equality-comparisons) to identify data items.
5. (Optional) Handle the [RowDoubleClick](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeList.RowDoubleClick) event to start editing a row when users double-click it.
