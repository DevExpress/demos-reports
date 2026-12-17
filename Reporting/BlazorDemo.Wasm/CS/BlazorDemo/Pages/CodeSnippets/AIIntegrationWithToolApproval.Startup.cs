using BlazorDemo.Services;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        services.AddScoped<ToolApprovalAIFunctions>();

        var azureOpenAIV1Endpoint = new Uri($"{azureOpenAIEndpoint.TrimEnd('/')}/openai/v1");
        var azureOpenAIClient = new OpenAI.OpenAIClient(
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey),
            new OpenAI.OpenAIClientOptions() { Endpoint = azureOpenAIV1Endpoint }
        );

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.ToolApproval, (provider, key) => {
            var toolApprovalFunctions = provider.GetRequiredService<ToolApprovalAIFunctions>();
            #pragma warning disable OPENAI001 // Responses API is experimental
            return azureOpenAIClient.GetResponsesClient()
                .AsIChatClient(deployment)
                .AsBuilder()
                .ConfigureOptions(x => {
                    x.Tools = [
                        toolApprovalFunctions.UpdateAccountTierTool,
                        toolApprovalFunctions.SendBulkEmailTool,
                        toolApprovalFunctions.ArchiveOrdersTool
                    ];
                    x.Reasoning = new() {
                        Effort = ReasoningEffort.Medium,
                        Output = ReasoningOutput.Full,
                    };
                })
                .UseFunctionInvocation()
                .Build().AsIChatResponseProvider();
            #pragma warning restore OPENAI001
        });

        services.AddDevExpressAI();
    }
}
