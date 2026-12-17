using System;
using System.Globalization;
using System.Threading.Tasks;

namespace BlazorDemo.Agents.WorkflowVisualization {
    // The module's state that the chat templates show, and the module commands that the templates call.
    // Templates run on the WebView thread; the module runs the commands on its own thread.
    public interface IWorkflowVisualizationHost {
        Task SendRequest(string text);
        void StartAnotherRequest();
        void OpenRequest(string requestId);
        void OnChatCleared();
        void ResetDemoData();
    }

    public sealed class WorkflowVisualizationContext {
        readonly IWorkflowVisualizationHost host;

        public WorkflowVisualizationContext(IWorkflowVisualizationHost host, PurchaseRequestStore store) {
            this.host = host;
            Store = store;
        }

        public PurchaseRequestStore Store { get; }

        public string CurrentRequestId { get; private set; }
        public string RestoredRequestId { get; private set; }
        public DateTime? RestoredSavedAt { get; private set; }

        // Raised on any thread when the templates must render again: a request changed, or a second passed.
        public event EventHandler Changed;

        public void RaiseChanged() => Changed?.Invoke(this, EventArgs.Empty);

        public void SetCurrentRequest(string requestId) {
            if(CurrentRequestId == requestId)
                return;
            CurrentRequestId = requestId;
            RaiseChanged();
        }

        public void SetRestored(string requestId, DateTime? savedAt) {
            CurrentRequestId = requestId;
            RestoredRequestId = requestId;
            RestoredSavedAt = savedAt;
            RaiseChanged();
        }

        public void ClearRestored() {
            if(CurrentRequestId == null && RestoredRequestId == null)
                return;
            CurrentRequestId = null;
            RestoredRequestId = null;
            RestoredSavedAt = null;
            RaiseChanged();
        }

        public Task SendRequest(string text) => host.SendRequest(text);
        public void StartAnotherRequest() => host.StartAnotherRequest();
        public void OpenRequest(string requestId) => host.OpenRequest(requestId);
        public void OnChatCleared() => host.OnChatCleared();
        public void ResetDemoData() => host.ResetDemoData();

        public static string FormatSize(int size) => (size / 1024.0).ToString("0.0", CultureInfo.InvariantCulture) + " KB";
    }
}
