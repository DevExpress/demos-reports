You can combine the AppBar with a [Drawer](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxDrawer) component to create a fully customized navigation experience. The Drawer can host a wide range of DevExpress Blazor components, including navigation controls, data editors, accordions, charts, and more.

To implement this layout:

1. Add a Drawer component alongside the AppBar.
1. Handle the hamburger button [click](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxAppBarHamburgerButton.Click?v=26.2) event and toggle the Drawer's [IsOpen](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxDrawer.IsOpen) property.

1. Place navigation content, such as a [TreeView](https://docs.devexpress.com/Blazor/405061/components/navigation-controls/treeview), inside the Drawer's content area.
