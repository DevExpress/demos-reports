using System;
using System.Collections.Generic;
using System.IO;
using System.Threading;
using System.Threading.Tasks;

namespace BlazorDemo.DataProviders {
    public class DocumentProvider : IDocumentProvider {
        static readonly HashSet<string> KnownDocuments = [
            "ActiveCustomers.docx",
            "AlbertEinstein.docx",
            "Example.docx",
            "FirstLook.docx",
            "MailMergeTemplate.docx",
            "SpellChecking.docx"
        ];

        public Task<byte[]> GetDocumentAsync(string name, CancellationToken cancellationToken = default(CancellationToken)) {
            if(name == null || !KnownDocuments.Contains(name))
                throw new ArgumentException("Unknown document.", nameof(name));
            return File.ReadAllBytesAsync(Path.Combine(AppContext.BaseDirectory, Path.Combine("Data", "Documents", name)), cancellationToken);
        }
    }
}
