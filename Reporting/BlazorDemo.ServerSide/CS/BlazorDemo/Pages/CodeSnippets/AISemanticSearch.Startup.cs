using BlazorDemo.Services;
using BlazorDemo.DataProviders;
using Microsoft.Extensions.DependencyInjection;
using System.ClientModel;
using OpenAI;

public class Startup {
    public void ConfigureServices(IServiceCollection services) {
        // ...
        services.AddSingleton<OpenAIClient>(_ => new OpenAIClient(
            new ApiKeyCredential("ApiKey"),
            new OpenAIClientOptions() { Endpoint = new Uri("https://<resource>.openai.azure.com/openai/v1") }
        ));
        services.AddSingleton<SmartFilterProvider>();
        services.AddSingleton<DictionaryEntryDataProvider>();
    }
}
