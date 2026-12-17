The **DevExpress Blazor Sidebar** supports adaptivity. When the container is too short to display all items, the Sidebar hides its items in an overflow menu (or modal window on mobile devices).

Use the following properties to control Sidebar behavior when container size changes:

* [AdaptivePriority](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxSideBarItem.AdaptivePriority) – Specifies the order in which items move to the overflow menu. Items with higher values are collapsed first (in this demo, **Calendar** and **Analytics**). The selected item always remains visible in the Sidebar.
* [Alignment](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxSideBarItem.Alignment) – Specifies item alignment. Items at the bottom of the Sidebar (**Help** and **Settings**) are always visible.
