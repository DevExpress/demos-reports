using BlazorDemo.Services;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        var azureOpenAIV1Endpoint = new Uri($"{azureOpenAIEndpoint.TrimEnd('/')}/openai/v1");
        var azureClient = new OpenAI.OpenAIClient(
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey),
            new OpenAI.OpenAIClientOptions() { Endpoint = azureOpenAIV1Endpoint }
        );

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.Reasoning, (provider, key) => {
            #pragma warning disable OPENAI001 // Responses API is experimental
            IChatClient chatClient = azureClient.GetResponsesClient()
                .AsIChatClient(deployment)
                .AsBuilder()
                .ConfigureOptions(o => {
                    o.Reasoning = new() {
                        Effort = ReasoningEffort.Medium,
                        Output = ReasoningOutput.Full,
                    };
                })
                .Build();
            #pragma warning restore OPENAI001
            return chatClient.AsIChatResponseProvider();
        });

        services.AddDevExpressAI();
    }
}
