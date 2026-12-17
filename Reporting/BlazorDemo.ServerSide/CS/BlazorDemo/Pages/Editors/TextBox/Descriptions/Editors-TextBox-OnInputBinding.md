You can [bind](https://docs.microsoft.com/en-us/aspnet/core/mvc/views/razor#bind) the editor's [Text](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTextBox.Text) property to a field. If a user modifies the input value, the editor updates its `Text` property. Use the [BindValueMode](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTextBox.BindValueMode) property to specify when updates occur:

* `OnLostFocus` (default) — Editor value is updated after the editor loses focus.
* `OnInput` — Editor value is updated whenever a user inputs a value.
* `OnDelayedInput` — Editor value is updated with a [delay](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTextBox.InputDelay) after a user makes changes.

**Try it**: Use the drop-down list in the demo card header to switch `BindValueMode`.
