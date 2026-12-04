using BlazorDemo.Services;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.AI;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        #pragma warning disable OPENAI001
        IChatClient asChatClient = new Azure.AI.OpenAI.AzureOpenAIClient(new Uri(azureOpenAIEndpoint),
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey))
            .GetResponsesClient().AsIChatClient(deployment);
        #pragma warning restore OPENAI001
        services.AddSingleton(asChatClient);
        services.AddDevExpressAI();
    }
}
