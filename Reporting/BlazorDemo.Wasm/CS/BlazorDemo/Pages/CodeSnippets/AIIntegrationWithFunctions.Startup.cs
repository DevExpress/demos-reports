using BlazorDemo.Services;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        var azureOpenAIV1Endpoint = new Uri($"{azureOpenAIEndpoint.TrimEnd('/')}/openai/v1");
        var azureOpenAIClient = new OpenAI.OpenAIClient(
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey),
            new OpenAI.OpenAIClientOptions() { Endpoint = azureOpenAIV1Endpoint }
        );
        #pragma warning disable OPENAI001 // Responses API is experimental
        IChatClient asChatClient = azureOpenAIClient.GetResponsesClient().AsIChatClient(deployment);
        #pragma warning restore OPENAI001

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.FunctionCalling, (provider, key) => {
            return asChatClient
                .AsBuilder()
                .ConfigureOptions(x => {
                    x.Tools = [CustomAIFunctions.GetWeatherTool, CustomAIFunctions.TestExceptionTool, CustomAIFunctions.GetTimeTool];
                })
                .UseFunctionInvocation()
                .Build()
                .AsIChatResponseProvider();
        });
        services.AddDevExpressAI();
    }
}
