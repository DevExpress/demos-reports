using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using AGUI.Abstractions;
using BlazorDemo.Data;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents.Orders;

public class OrderClientSideChatClient(IChatClient innerClient) : DelegatingChatClient(innerClient) {
    static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    public override Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken cancellationToken = default
    ) {
        return GetStreamingResponseAsync(messages, options, cancellationToken)
            .ToChatResponseAsync(cancellationToken);
    }

    public override async IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        [EnumeratorCancellation] CancellationToken cancellationToken = default
    ) {
        await foreach(var update in base.GetStreamingResponseAsync(RemoveUiOnlyContents(messages), options, cancellationToken).ConfigureAwait(false)) {
            if(
                update.RawRepresentation is ActivitySnapshotEvent activitySnapshot &&
                TryReadProcess(activitySnapshot, out PurchaseOrderProcess? process) &&
                process is not null
            ) {
                yield return new ChatResponseUpdate {
                    Role = update.Role ?? ChatRole.Assistant,
                    ConversationId = update.ConversationId,
                    ResponseId = update.ResponseId,
                    RawRepresentation = update.RawRepresentation,
                    Contents = [new OrderProcessContent(process)]
                };
                continue;
            }

            if(
                update.RawRepresentation is CustomEvent customEvent &&
                (string.Equals(customEvent.Name, OrderWorkflowMessages.PurchaseOrderIssuedEventName, StringComparison.Ordinal) ||
                string.Equals(customEvent.Name, OrderWorkflowMessages.PurchaseOrderRejectedEventName, StringComparison.Ordinal)) &&
                TryReadIssuedPurchaseOrder(customEvent, out PurchaseOrder? purchaseOrder) &&
                purchaseOrder is not null
            ) {
                yield return new ChatResponseUpdate {
                    Role = update.Role ?? ChatRole.Assistant,
                    ConversationId = update.ConversationId,
                    ResponseId = update.ResponseId,
                    RawRepresentation = update.RawRepresentation,
                    Contents = [new IssuedOrderContent(purchaseOrder)]
                };
                continue;
            }

            yield return update;
        }
    }

    static IEnumerable<ChatMessage> RemoveUiOnlyContents(IEnumerable<ChatMessage> messages) {
        foreach(var message in messages) {
            if(!message.Contents.Any(IsUiOnlyContent)) {
                yield return message;
                continue;
            }

            var contents = message.Contents
                                  .Where(content => !IsUiOnlyContent(content))
                                  .ToList();
            if(contents.Count == 0)
                continue;

            yield return new ChatMessage(message.Role, contents) {
                AuthorName = message.AuthorName,
                MessageId = message.MessageId,
                RawRepresentation = message.RawRepresentation,
                AdditionalProperties = message.AdditionalProperties
            };
        }
    }

    static bool IsUiOnlyContent(AIContent content) =>
        content is OrderProcessContent or IssuedOrderContent;

    static bool TryReadProcess(ActivitySnapshotEvent activitySnapshot, out PurchaseOrderProcess? process) {
        try {
            process = activitySnapshot.Content.Deserialize<PurchaseOrderProcess>(JsonOptions);
            return process is not null;
        } catch(JsonException) {
            process = null;
            return false;
        }
    }

    static bool TryReadIssuedPurchaseOrder(CustomEvent customEvent, out PurchaseOrder? purchaseOrder) {
        try {
            purchaseOrder = customEvent.Value?.Deserialize<PurchaseOrder>(JsonOptions);
            return purchaseOrder is not null;
        } catch(JsonException) {
            purchaseOrder = null;
            return false;
        }
    }
}
