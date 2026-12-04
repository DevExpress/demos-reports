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
        services.AddDevExpressAI(aiConfig =>
            aiConfig.AddWebReportingAIIntegration(reportingCfg => {
                reportingCfg
                .AddPromptToReportConverter()
                .AddPromptToExpressionConverter()
                .AddLocalization()
                .AddSummarization(configure => configure.SetSummarizationMode(SummarizationMode.Abstractive))
                .AddTranslation(translationCfg => {
                    translationCfg
                        .EnableTranslation()
                        .EnableInlineTranslation()
                        .SetLanguages(new List<LanguageInfo>() {
                                        new LanguageInfo(){ Id = "es-ES", Text = "Spanish"},
                                        new LanguageInfo(){ Id = "de-DE", Text = "German"},
                        });
                });
            });
        );
    }
}
