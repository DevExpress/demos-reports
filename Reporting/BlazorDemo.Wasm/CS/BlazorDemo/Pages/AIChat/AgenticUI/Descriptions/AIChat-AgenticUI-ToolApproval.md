<div class="alert dxbl-alert alert-primary" role="alert">Important note: AI services used for this demo have been rate limited. As such, you may experience performance-related delays when exploring the capabilities of DevExpress AI-powered Extensions.
<br />When connected to your own AI model/service without rate limits, DevExpress AI-powered Extensions will perform seamlessly, without artificial delays.</div>

DevExpress Blazor [AI Chat](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat) can pause a conversation when the AI model requests a potentially damaging tool call and ask the user to approve it. The component renders the approval request, sends the decision back to the model, and continues the response. No templates or manual message processing are required.

This demo exposes the related settings as options:

- **Show Always Approve Button** - the [AlwaysApproveButtonVisible](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.AlwaysApproveButtonVisible) property. When enabled, users can approve a tool once or always.
- **Response Mode** - the [ToolApprovalResponseMode](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.ToolApprovalResponseMode) property: `Manual` asks for every request, `AlwaysApprove` and `AlwaysReject` answer all requests automatically.

To customize the approval UI, use the [ToolApprovalContentTemplate](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor.Chat.DxAIChat.ToolApprovalContentTemplate) (see the "Customize Content Visualizations" demo).
