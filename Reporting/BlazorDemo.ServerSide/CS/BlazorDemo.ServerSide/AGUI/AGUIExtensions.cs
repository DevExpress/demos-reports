using System;
using System.Threading;
using AGUI.Abstractions;
using AGUI.Formatting;
using AGUI.Server;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using JsonOptions=Microsoft.AspNetCore.Http.Json.JsonOptions;

namespace BlazorDemo.AspNetCoreHost.AGUI;

public static class AGUIExtensions {
    public static IEndpointConventionBuilder MapAGUI(
        this IEndpointRouteBuilder endpoints,
        string pattern,
        string serviceKey
    ) {
        return endpoints.MapPost(pattern,
        (
            [FromBody] RunAgentInput input,
            [FromServices] IOptions<JsonOptions> jsonOptions,
            HttpContext httpContext,
            CancellationToken cancellationToken
        ) => {
            var jsonSerializerOptions = jsonOptions.Value.SerializerOptions;
            var ctx = input.ToChatRequestContext(jsonSerializerOptions);
            httpContext.Session.SetString("ConversationId", input.ThreadId);

            var chatClient = httpContext.RequestServices.GetRequiredKeyedService<IChatClient>(serviceKey);
            var updates = chatClient.GetStreamingResponseAsync(ctx.Messages, ctx.ChatOptions, cancellationToken);
            var events = updates.AsAGUIEventStreamAsync(ctx, cancellationToken);

            return AGUIResults.Events(events, httpContext, cancellationToken);
        });
    }

    public static IServiceCollection AddAGUI(this IServiceCollection services) {
        ArgumentNullException.ThrowIfNull(services);

        services.TryAddEnumerable(ServiceDescriptor.Singleton<IAGUIEventStreamFormatter, SseEventStreamFormatter>());

        services.Configure<JsonOptions>(options => {
            options.SerializerOptions.TypeInfoResolverChain.Add(AIJsonUtilities.DefaultOptions.TypeInfoResolver!);
            options.SerializerOptions.TypeInfoResolverChain.Add(AGUIJsonSerializerContext.Default);
            AGUIJsonUtilities.RegisterInterruptContentTypes(options.SerializerOptions);
        });

        return services;
    }
}
