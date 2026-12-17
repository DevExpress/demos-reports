using BlazorDemo.Services;
using BlazorDemo.Agents;
using BlazorDemo.Agents.WorkflowVisualization;
using DevExpress.AIIntegration.Chat;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        var azureOpenAIV1Endpoint = new Uri($"{azureOpenAIEndpoint.TrimEnd('/')}/openai/v1");
        var azureOpenAIClient = new OpenAI.OpenAIClient(
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey),
            new OpenAI.OpenAIClientOptions() { Endpoint = azureOpenAIV1Endpoint }
        );
        IChatClient asChatClient = azureOpenAIClient.GetChatClient(deployment).AsIChatClient();

        // Scoped: the provider keeps a run that waits for an answer, so the answer must reach the same instance.
        services.AddScoped<PurchaseRequestStore>();
        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.WorkflowVisualization, (provider, key) => {
            return AgentFactory.CreatePurchaseAssistant(asChatClient, provider.GetRequiredService<PurchaseRequestStore>());
        });

        services.AddDevExpressAI();
    }
}
