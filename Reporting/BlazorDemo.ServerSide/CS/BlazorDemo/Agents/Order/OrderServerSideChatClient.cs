using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;
using BlazorDemo.Data;
using BlazorDemo.Services;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents.Orders;

public class OrderServerSideChatClient(HITLOrderRepository repository, IChatClient innerChatClient) : IChatClient {
    const string IntentInstructions =
        "You are a router for a purchasing chat demo.\n" +
        "Decide whether the user's latest message asks to create, prepare, raise, draft, issue, approve, " +
        "or otherwise start a purchase order for the currently selected requisition/request.\n" +
        "Output exactly one token:\n" +
        "START_PURCHASE_ORDER - when the deterministic purchase-order workflow should start.\n" +
        "CHAT - for greetings, questions, explanations, status questions, " +
        "or anything that should remain ordinary chat.";

    const string ChatInstructions =
        "You are a helpful purchasing assistant in an AG-UI demo.\n" +
        "You can discuss purchase-order workflow behavior, " +
        "but you must not pretend that a purchase order was created.\n" +
        "If the user wants to create or prepare a purchase order, " +
        "ask them to request it explicitly so the workflow can start.\n" +
        "Keep answers concise.";

    readonly OrderWorkflowRunner workflowRunner = new OrderWorkflowRunner(repository);

    public Task<ChatResponse> GetResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        CancellationToken cancellationToken = default
    ) {
        return GetStreamingResponseAsync(messages, options, cancellationToken)
            .ToChatResponseAsync(cancellationToken);
    }

    public async IAsyncEnumerable<ChatResponseUpdate> GetStreamingResponseAsync(
        IEnumerable<ChatMessage> messages,
        ChatOptions? options = null,
        [EnumeratorCancellation] CancellationToken cancellationToken = default
    ) {
        var messageList = messages.ToList();

        if(OrderWorkflowMessages.TryReadApprovalDecision(messageList, out ApprovalDecision? decision)) {
            await foreach(var update in workflowRunner.ContinueAsync(decision, cancellationToken).ConfigureAwait(false))
                yield return update;
            yield break;
        }

        var userText = GetLatestUserText(messageList);
        if(string.IsNullOrWhiteSpace(userText)) {
            yield return OrderWorkflowMessages.Text("Tell me what you would like to do with the selected requisition.");
            yield break;
        }

        if(!await ShouldStartWorkflowAsync(userText, cancellationToken).ConfigureAwait(false)) {
            await foreach(var update in ContinueFreeChatAsync(userText, cancellationToken).ConfigureAwait(false))
                yield return update;
            yield break;
        }

        await foreach(var update in workflowRunner.StartAsync(cancellationToken).ConfigureAwait(false))
            yield return update;
    }

    public object? GetService(Type serviceType, object? serviceKey = null) =>
        serviceKey is null && serviceType.IsInstanceOfType(this)
            ? this
            : innerChatClient.GetService(serviceType, serviceKey);

    public void Dispose() {
        innerChatClient.Dispose();
    }

    async Task<bool> ShouldStartWorkflowAsync(string userText, CancellationToken cancellationToken) {
        var response = await innerChatClient.GetResponseAsync([
            new ChatMessage(ChatRole.System, IntentInstructions),
            new ChatMessage(ChatRole.User, userText)
        ],
        cancellationToken: cancellationToken).ConfigureAwait(false);

        var decision = response.Text.Trim();
        return decision.StartsWith("START_PURCHASE_ORDER", StringComparison.OrdinalIgnoreCase);
    }

    async IAsyncEnumerable<ChatResponseUpdate> ContinueFreeChatAsync(
        string userText,
        [EnumeratorCancellation] CancellationToken cancellationToken
    ) {
        await foreach(var update in innerChatClient.GetStreamingResponseAsync([
            new ChatMessage(ChatRole.System, ChatInstructions),
            new ChatMessage(ChatRole.User, userText)
        ],
        cancellationToken: cancellationToken).ConfigureAwait(false)) {
            yield return update;
        }
    }

    static string GetLatestUserText(IEnumerable<ChatMessage> messages) =>
        messages
            .LastOrDefault(message => message.Role == ChatRole.User)?
            .Text ??
        string.Empty;
}
