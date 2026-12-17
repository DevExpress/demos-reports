using System.Collections.Generic;
using BlazorDemo.Data;
using DevExpress.Images.Blazor.Internal;

namespace BlazorDemo.Pages.Icons.IconExplorer;

public class FilterValues {
    public IconSet IconSet { get; set; } = IconSet.Auto;
    public HashSet<IconSize> IconSizes { get; } = new();
    public HashSet<IconPalette> IconPalettes { get; } = new();

    public bool HasActiveFilters =>
        IconSet != IconSet.Auto || IconSizes.Count > 0 || IconPalettes.Count > 0;

    public bool Matches(DemoIcon icon) =>
        (IconSet == IconSet.Auto || icon.Key.Set == IconSet) &&
        (IconPalettes.Count == 0 || IconPalettes.Contains(icon.Key.Palette)) &&
        (IconSizes.Count == 0 || IconSizes.Contains(icon.Key.Size));
}
