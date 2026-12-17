using System;
using System.Net.Http;
using BlazorDemo.Agents;
using BlazorDemo.Agents.AGUI;
using BlazorDemo.Agents.Weather;
using BlazorDemo.Services;
using DevExpress.AIIntegration.Chat;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Hosting;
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
        #pragma warning disable OPENAI001 // Responses API is experimental
        IChatClient asChatClient = azureOpenAIClient.GetResponsesClient().AsIChatClient(deployment);
        #pragma warning restore OPENAI001

        services.AddSingleton<WeatherService>();
        services.AddSingleton<WeatherAgentTools>();

        services.AddKeyedScoped<IChatClient>(ChatClientKeys.WeatherAgent, (provider, key) => {
            var chatClient = provider.GetRequiredService<IChatClient>();
            var weatherTools = provider.GetRequiredService<WeatherAgentTools>();
            var agentFactory = new AgentFactory(chatClient);

            return agentFactory.CreateWeatherAgent(weatherTools.GetWeatherTool(), (string)key);
        });

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.AGUIWeather, (provider, key) => {
            var httpClient = provider.GetRequiredService<HttpClient>();
            var navigationManager = provider.GetRequiredService<NavigationManager>();
            string endpoint = new Uri(new Uri(navigationManager.BaseUri), $"api/{AIChatResourcesEndpoints.WeatherAgentEndpoint}").ToString();

            return AgentFactory.CreateAGUIWeatherResponseProvider(httpClient, endpoint);
        });

        services.AddDevExpressAI();
        services.AddAGUI();
    }

    public void ConfigureApp(WebHostBuilderContext context, IApplicationBuilder app) {
        // ...
        app.UseEndpoints(endpoints => {
            endpoints.MapAGUI($"api/{AIChatResourcesEndpoints.WeatherAgentEndpoint}", ChatClientKeys.WeatherAgent);
            endpoints.MapControllers();

            endpoints.MapFallbackToPage("/_Host");
        });
    }
}
