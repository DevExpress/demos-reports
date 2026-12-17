using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using BlazorDemo.Services;
using Microsoft.Agents.AI.Workflows;
using Microsoft.Agents.AI.Workflows.Checkpointing;

namespace BlazorDemo.Agents.WorkflowVisualization {
    // The demo's ERP system: purchase requests, the manager's inbox, and the workflow checkpoints.
    // The service is scoped: every user gets their own requests. The data is kept in memory, so a request that waits
    // for an answer goes on after the user opens another demo and comes back. A real application keeps it in a database.
    public sealed class PurchaseRequestStore : ICheckpointStore<JsonElement> {
        // The requests made before the demo end with PR-0141.
        const int LastHistoryRequestNumber = 141;
        readonly object sync = new object();
        int lastRequestNumber = LastHistoryRequestNumber;
        List<PurchaseRequestRecord> requests = CreateHistoryRecords();
        readonly Dictionary<string, CheckpointEntry> checkpoints = new Dictionary<string, CheckpointEntry>();
        int responses;

        sealed class CheckpointEntry {
            public string CheckpointId { get; set; }
            public JsonElement Value { get; set; }
        }

        // Raised on any thread when a request changes.
        public event EventHandler Changed;

        // True while the chat gets a response: another request cannot be opened until the response ends.
        public bool IsResponding {
            get {
                lock(sync)
                    return responses > 0;
            }
        }

        // PurchaseAssistant calls these at the start and at the end of every chat response.
        public void BeginResponse() {
            lock(sync)
                responses++;
            RaiseChanged();
        }

        public void EndResponse() {
            lock(sync)
                responses--;
            RaiseChanged();
        }

        // True when the demo has created requests, so Reset has something to remove.
        public bool HasDemoRequests {
            get {
                lock(sync)
                    return lastRequestNumber != LastHistoryRequestNumber;
            }
        }

        public IReadOnlyList<PurchaseRequestRecord> GetRequests() {
            lock(sync)
                return requests.Select(request => request.Clone()).ToArray();
        }

        public PurchaseRequestRecord Find(string id) {
            if(id == null)
                return null;
            lock(sync)
                return requests.FirstOrDefault(request => request.Id == id)?.Clone();
        }

        // The workflow creates the record in its first step, so the record's run is running from the start.
        public string CreateRequest() {
            string id;
            lock(sync) {
                lastRequestNumber++;
                id = "PR-" + lastRequestNumber.ToString("0000");
                requests.Add(new PurchaseRequestRecord {
                    Id = id,
                    RequestedBy = PurchaseCatalog.Requester,
                    Date = TutorialConstants.Today,
                    Status = PurchaseRequestStatus.Draft,
                    LiveState = WorkflowLiveState.Running,
                });
            }
            RaiseChanged();
            return id;
        }

        public void Update(string id, Action<PurchaseRequestRecord> update) {
            lock(sync) {
                PurchaseRequestRecord request = requests.FirstOrDefault(item => item.Id == id);
                if(request == null)
                    return;
                update(request);
            }
            RaiseChanged();
        }

        // The simulated manager answers every request whose reply is due. Returns true when a reply arrived.
        public bool DeliverDueReplies(DateTime utcNow) {
            bool delivered = false;
            lock(sync) {
                foreach(PurchaseRequestRecord request in requests) {
                    if(!request.IsWaitingForManager || request.Approved != null || request.ReplyDueUtc > utcNow)
                        continue;
                    bool approved = (request.Total ?? 0) <= PurchaseCatalog.ManagerApprovesUpTo;
                    request.Approved = approved;
                    request.ManagerComment = approved ? PurchaseCatalog.ApprovedComment : PurchaseCatalog.RejectedComment;
                    request.Status = approved ? PurchaseRequestStatus.Approved : PurchaseRequestStatus.Rejected;
                    delivered = true;
                }
            }
            if(delivered)
                RaiseChanged();
            return delivered;
        }

        public bool HasPendingReplies() {
            lock(sync)
                return requests.Any(request => request.IsWaitingForManager && request.Approved == null);
        }

        // Demo: the manager replies at once.
        public void ReplyNow(string id) {
            Update(id, record => {
                if(record.IsWaitingForManager && record.Approved == null)
                    record.ReplyDueUtc = DateTime.UtcNow;
            });
            DeliverDueReplies(DateTime.UtcNow);
        }

        // PurchaseRunTracking calls these when a run ends without waiting for an answer.
        // The run finished: the request does not need its workflow any more.
        public void EndRun(string id) {
            Update(id, RemoveWorkflowUnsafe);
        }

        // The run was stopped in the middle of a step or failed. It cannot go on, so the request is cancelled.
        public void CancelRun(string id) {
            Update(id, record => {
                RemoveWorkflowUnsafe(record);
                if(record.Status != PurchaseRequestStatus.Ordered)
                    record.Status = PurchaseRequestStatus.Cancelled;
                // The request does not wait for the manager's reply any more.
                record.IsReplyApplied = true;
            });
        }

        void RemoveWorkflowUnsafe(PurchaseRequestRecord record) {
            record.LiveState = WorkflowLiveState.None;
            record.ChatHistory = null;
            if(record.SessionId != null)
                checkpoints.Remove(record.SessionId);
        }

        // Returns the demo to its first start: only the requests made before the demo, and no workflows.
        public void Reset() {
            lock(sync) {
                lastRequestNumber = LastHistoryRequestNumber;
                requests = CreateHistoryRecords();
                checkpoints.Clear();
            }
            RaiseChanged();
        }

        // Only the latest checkpoint of a session is kept: the workflow provider resumes only from the latest one.
        ValueTask<CheckpointInfo> ICheckpointStore<JsonElement>.CreateCheckpointAsync(string sessionId, JsonElement value, CheckpointInfo parent) {
            var checkpoint = new CheckpointInfo(sessionId, Guid.NewGuid().ToString("N"));
            lock(sync) {
                checkpoints[sessionId] = new CheckpointEntry { CheckpointId = checkpoint.CheckpointId, Value = value.Clone() };
                PurchaseRequestRecord request = requests.FirstOrDefault(item => item.SessionId == sessionId);
                if(request != null)
                    request.CheckpointSize = value.GetRawText().Length;
            }
            RaiseChanged();
            return new ValueTask<CheckpointInfo>(checkpoint);
        }

        ValueTask<JsonElement> ICheckpointStore<JsonElement>.RetrieveCheckpointAsync(string sessionId, CheckpointInfo key) {
            lock(sync) {
                if(!checkpoints.TryGetValue(sessionId, out CheckpointEntry entry) || entry.CheckpointId != key.CheckpointId)
                    throw new KeyNotFoundException("Checkpoint '" + key.CheckpointId + "' was not found.");
                return new ValueTask<JsonElement>(entry.Value);
            }
        }

        ValueTask<IEnumerable<CheckpointInfo>> ICheckpointStore<JsonElement>.RetrieveIndexAsync(string sessionId, CheckpointInfo withParent) {
            lock(sync) {
                IEnumerable<CheckpointInfo> index = checkpoints.TryGetValue(sessionId, out CheckpointEntry entry)
                    ? new[] { new CheckpointInfo(sessionId, entry.CheckpointId) }
                    : Array.Empty<CheckpointInfo>();
                return new ValueTask<IEnumerable<CheckpointInfo>>(index);
            }
        }

        void RaiseChanged() => Changed?.Invoke(this, EventArgs.Empty);

        static List<PurchaseRequestRecord> CreateHistoryRecords() {
            return new List<PurchaseRequestRecord> {
                CreateHistoryRecord("PR-0137", "Docking station", 4, 916m, "Mike Brown", new DateTime(2026, 10, 2), PurchaseRequestStatus.Ordered),
                CreateHistoryRecord("PR-0138", "Standing desk", 2, 1180m, "Lena Ortiz", new DateTime(2026, 10, 6), PurchaseRequestStatus.Ordered),
                CreateHistoryRecord("PR-0139", "27\" monitor", 6, 2340m, "Emily Carter", new DateTime(2026, 10, 9), PurchaseRequestStatus.Ordered),
                CreateHistoryRecord("PR-0140", "Conference camera", 1, 1450m, "Tom Hale", new DateTime(2026, 10, 14), PurchaseRequestStatus.Cancelled),
                CreateHistoryRecord("PR-0141", "Office chair", 8, 2800m, "Mike Brown", new DateTime(2026, 10, 21), PurchaseRequestStatus.Ordered),
            };
        }

        static PurchaseRequestRecord CreateHistoryRecord(string id, string item, int quantity, decimal total, string requestedBy, DateTime date, string status) =>
            new PurchaseRequestRecord { Id = id, Item = item, Quantity = quantity, Total = total, RequestedBy = requestedBy, Date = date, Status = status };
    }
}
