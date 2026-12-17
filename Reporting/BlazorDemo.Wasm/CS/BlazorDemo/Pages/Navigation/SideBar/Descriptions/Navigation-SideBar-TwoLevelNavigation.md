This demo implements two-level navigation within an application using DevExpress Blazor **Sidebar**, [Drawer](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxDrawer), and [TreeView](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxTreeView) components as follows:

* The Sidebar lists app modules. The first Sidebar item opens and closes the drawer.
* The drawer panel displays selected module pages within Blazor TreeView. The Sidebar's [SelectionChanged](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxSideBar.SelectionChanged) event handler loads those pages.