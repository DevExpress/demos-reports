<div class="alert dxbl-alert alert-primary" role="alert">Important note: AI services used for this demo have been rate limited. As such, you may experience performance-related delays when exploring the capabilities of DevExpress AI-powered Extensions.
<br />When connected to your own AI model/service without rate limits, DevExpress AI-powered Extensions will perform seamlessly, without artificial delays.</div>

DevExpress Blazor [AI Chat](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat) displays model reasoning, tool calls, and tool approval requests out of the box. To replace the built-in UI for any of these content types, define the corresponding template:

- [ReasoningContentTemplate](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.ReasoningContentTemplate) - renders model reasoning (the `ReasoningText` property).
- [FunctionCallInfoContentTemplate](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.FunctionCallInfoContentTemplate) - renders tool calls (the `FunctionCalls` collection). Each item contains the tool call request, its result, and whether the user rejected the call.
- [ToolApprovalContentTemplate](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.ToolApprovalContentTemplate) - renders tool approval requests (the `ToolApprovalRequests` collection). Call the `ApproveRequestAsync` or `RejectRequestAsync` method to send the user's decision to the AI model.

Each template receives a [BlazorChatMessage](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.BlazorChatMessage) object as the context parameter.

In this demo, the AI assistant manages CRM records. Each prompt suggestion asks the assistant to perform an action that requires approval, such as a bulk account update. The templates display:

- Reasoning as a list of steps.
- Tool calls as cards with tool arguments, a status badge (Running, Completed, Failed, or Rejected), and the result.
- Approval requests as cards with action details and Approve and Reject buttons.

The [MessageContentTemplate](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.MessageContentTemplate) property renders Markdown responses as HTML (see the "Rich Formatted Response" demo).
