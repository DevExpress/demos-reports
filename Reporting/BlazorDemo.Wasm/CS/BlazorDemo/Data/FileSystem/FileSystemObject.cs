using System.Collections.Generic;
using DevExpress.Images.Blazor;

namespace BlazorDemo.Data.FileSystem;

public class FileSystemObject {
    public string Name { get; private set; }
    public bool? Checked { get; private set; } = false;
    public string FileNameExtension { get; private set; }
    public string IconUrl => Type switch {
        FileElementType.FileFolder => Icons.Folder.PaletteColored,
        FileElementType.TextFile => Icons.DocumentTxt.PaletteColored,
        FileElementType.WordDocument => Icons.DocumentDocx.PaletteColored,
        FileElementType.PowerPointPresentation => Icons.DocumentPptx.PaletteColored,
        FileElementType.ExcelWorksheet => Icons.DocumentXlsx.PaletteColored,
        FileElementType.PdfDocument => Icons.DocumentPdf.PaletteColored,
        FileElementType.Mp3AudioFile => Icons.MusicNoteRed.PaletteColored,
        FileElementType.Mp4VideoFile => Icons.VideoCamera.PaletteColored,
        FileElementType.MovVideoFile => Icons.VideoCamera.PaletteColored,
        FileElementType.JpgImageFile => Icons.Image.PaletteColored,
        FileElementType.PngImageFile => Icons.Image.PaletteColored,
        _ => Icons.Document.PaletteColored
    };
    public FileElementType Type { get; private set; }
    public List<FileSystemObject> Content { get; private set; }

    public FileSystemObject(string name, string type, List<FileSystemObject> content = null) {
        Name = AssignName(name, type);
        FileNameExtension = type;
        Type = AssignType(type);
        Content = content;
    }

    string AssignName(string name, string type) {
        string extension = type == "folder" ? "" : "." + type;
        return (name + extension);
    }

    private FileElementType AssignType(string type) {
        FileElementType fileType = FileElementType.FileFolder;
        if(FileSettings.types.TryGetValue(type, out FileElementType value)) {
            fileType = value;
        }

        return fileType;
    }
}
