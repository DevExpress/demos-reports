using System;
using DevExpress.Blazor.Internal;
using DevExpress.Images.Blazor;
using DevExpress.Images.Blazor.Internal;

namespace BlazorDemo.Data;

public record DemoIcon(IconKey Key) {
    public string Name => Key.Id.ToString();
    public string Uri => IconUri.GetIconUri(Key);
    public string AdaptiveApi => $"{nameof(Icons)}.{Key.Id}";
    public string StaticApi => $"{nameof(Icons)}.{Key.Id}.Set{Key.Set}.Palette{Key.Palette}.{Key.Size}";

    public string Size => SizeToText(Key.Size);
    public string Palette => Key.Palette.ToString();
    public string Set => Key.Set.ToString();

    public string IconPreviewCssClass =>
        Utils.CombineCssClasses("icon-preview", $"size-{(int)Key.Size}", Name.Contains("white", StringComparison.OrdinalIgnoreCase) ? "icon-white" : null);

    public static string SizeToText(IconSize size) => size == IconSize.Auto ? "All" : $"{(int)size}px";
}
