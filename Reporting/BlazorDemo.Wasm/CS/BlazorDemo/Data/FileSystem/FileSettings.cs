using System.Collections.Generic;
using System.Linq;

namespace BlazorDemo.Data.FileSystem;

public static class FileSettings {
    public static Dictionary<string, FileElementType> types => TypesCollection().ToDictionary(x => x.Key, x => x.Value);

    static IEnumerable<KeyValuePair<string, FileElementType>> TypesCollection() {
        yield return new KeyValuePair<string, FileElementType>("txt", FileElementType.TextFile);
        yield return new KeyValuePair<string, FileElementType>("docx", FileElementType.WordDocument);
        yield return new KeyValuePair<string, FileElementType>("pptx", FileElementType.PowerPointPresentation);
        yield return new KeyValuePair<string, FileElementType>("xlsx", FileElementType.ExcelWorksheet);
        yield return new KeyValuePair<string, FileElementType>("pdf", FileElementType.PdfDocument);
        yield return new KeyValuePair<string, FileElementType>("mp3", FileElementType.Mp3AudioFile);
        yield return new KeyValuePair<string, FileElementType>("mp4", FileElementType.Mp4VideoFile);
        yield return new KeyValuePair<string, FileElementType>("mov", FileElementType.MovVideoFile);
        yield return new KeyValuePair<string, FileElementType>("jpg", FileElementType.JpgImageFile);
        yield return new KeyValuePair<string, FileElementType>("jpeg", FileElementType.JpgImageFile);
        yield return new KeyValuePair<string, FileElementType>("png", FileElementType.PngImageFile);
        yield return new KeyValuePair<string, FileElementType>("folder", FileElementType.FileFolder);
    }
}
