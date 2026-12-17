using System;
using System.Net.Http;
using BlazorDemo.Agents;
using BlazorDemo.Agents.AGUI;
using BlazorDemo.Agents.Orders;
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

        services.AddSingleton<IOrderRepository, OrderRepository>();
        services.AddScoped<OrderAgentTools>();
        services.AddScoped<ConversationContext>();

        services.AddKeyedScoped<IChatClient>(ChatClientKeys.OrdersAgent, (provider, key) => {
            var chatClient = provider.GetRequiredService<IChatClient>();
            var ordersTools = provider.GetRequiredService<OrderAgentTools>();
            var agentFactory = new AgentFactory(chatClient);

            return agentFactory.CreateOrdersAgent(ordersTools.GetOrdersTools(), (string)key);
        });

        services.AddKeyedScoped<IChatResponseProvider>(ChatClientKeys.AGUIOrders, (provider, key) => {
            var httpClient = provider.GetRequiredService<HttpClient>();
            var context = provider.GetRequiredService<ConversationContext>();
            var navigationManager = provider.GetRequiredService<NavigationManager>();
            string endpoint = new Uri(new Uri(navigationManager.BaseUri), $"api/{AIChatResourcesEndpoints.OrdersAgentEndpoint}").ToString();

            return AgentFactory.CreateAGUIOrdersResponseProvider(httpClient, endpoint, context);
        });

        services.AddDevExpressAI();
        services.AddAGUI();
    }

    public void ConfigureApp(WebHostBuilderContext context, IApplicationBuilder app) {
        // ...
        app.UseEndpoints(endpoints => {
            endpoints.MapAGUI($"api/{AIChatResourcesEndpoints.OrdersAgentEndpoint}", ChatClientKeys.OrdersAgent);
            endpoints.MapControllers();

            endpoints.MapFallbackToPage("/_Host");
        });
    }
}
