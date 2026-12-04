using BlazorDemo.Services;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        #pragma warning disable OPENAI001
        IChatClient asChatClient = new Azure.AI.OpenAI.AzureOpenAIClient(new Uri(azureOpenAIEndpoint),
            new System.ClientModel.ApiKeyCredential(azureOpenAIKey))
            .GetResponsesClient().AsIChatClient(deployment);
        #pragma warning restore OPENAI001

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.FunctionCallingWithGrid, (provider, key) => {
            var baseClient = provider.GetService<IChatClient>();
            return baseClient.AsBuilder()
               .UseDXTools()
               .UseFunctionInvocation()
               .Build(provider)
               .AsIChatResponseProvider();
        });
        services.AddDevExpressAI();
    }
}
