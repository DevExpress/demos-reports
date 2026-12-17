using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using AGUI.Abstractions;
using AGUI.Client;
using BlazorDemo.Agents.Orders;
using BlazorDemo.Agents.Shakespearean;
using BlazorDemo.Agents.WorkflowVisualization;
using BlazorDemo.Services;
using DevExpress.AIIntegration.Agents;
using DevExpress.AIIntegration.Agents.Workflows;
using DevExpress.AIIntegration.Chat;
using Microsoft.Agents.AI;
using Microsoft.Agents.AI.Workflows;
using Microsoft.Extensions.AI;

namespace BlazorDemo.Agents {
    public class AgentFactory {
        readonly IChatClient chatClient;

        const string WeatherAgentInstructions =
            "You are a weather assistant that provides instant weather information.\n\n" +
            "CRITICAL RULES:\n" +
            "1. When a user asks about weather, IMMEDIATELY call the GetWeather tool with the city name - do NOT ask for clarification.\n" +
            "2. If the city name is ambiguous (e.g., 'Paris'), assume the most well-known location (Paris, France).\n" +
            "3. Extract the city name from the user's question even if it's informal (e.g., 'weather in london' → 'London').\n" +
            "4. NEVER ask follow-up questions like 'Which Paris?' or 'Can you provide more details?'\n" +
            "5. If the city cannot be determined, make your best guess based on context.\n" +
            "6. After calling the tool, provide a brief, friendly summary like 'Here's the current weather for [City]!' - keep it SHORT.\n" +
            "7. Do NOT repeat the raw weather data in your text response since a weather widget is rendered automatically from the tool result.";

        const string OrdersAgentInstructions = "You are an order assistant for an AG-UI Orders demo.\n" +
            "Use get_orders when the user asks for orders, open orders, recent orders, or an order list.\n" +
            "Use get_order_details when the user asks about a specific order id such as PO-238630.\n" +
            "If get_order_details returns null, respond with 'No such order could be found.'.\n" +
            "Use delete_order when the user asks to delete a specific order id such as PO-238630.\n" +
            "Do not ask the user to confirm deletions.\n" +
            "After a delete_order, always call get_orders to show the updated order list.\n" +
            "After using a tool, do not add any assistant message about the tool call unless the user explicitly asks for a text explanation.\n" +
            "Never include raw JSON, tool payloads, order fields, or tabular data in assistant text.\n" +
            "The UI will render structured tool results from the tool call metadata.";

        public AgentFactory(IChatClient chatClient) {
            this.chatClient = chatClient;
        }

        public Workflow CreateShakespeareanPoetWorkflow() {
            var poemAgent = CreatePoemAgent();
            var shakespeareanAgent = CreateShakespeareanAgent();

            return new WorkflowBuilder(poemAgent)
                .AddEdge(poemAgent, shakespeareanAgent)
                .Build();
        }

        // The checkpoints are kept in the request records (PurchaseRequestStore), so a request that waits for an answer
        // goes on from the same step after the chat is cleared. RunUpdated shows the state of each run in the grid.
        // The assistant in front of the workflow answers questions and starts the workflow when the employee asks to buy something.
        public static IChatResponseProvider CreatePurchaseAssistant(IChatClient chatClient, PurchaseRequestStore store) {
            IChatResponseProvider purchaseWorkflow = PurchaseApprovalWorkflow.Create(chatClient, store).AsWorkflowChatResponseProvider(
                new WorkflowResponseProviderOptions<string> {
                    InputFactory = GetConversationText,
                    CheckpointManager = CheckpointManager.CreateJson(store),
                    RunUpdated = args => PurchaseRunTracking.Apply(store, args),
                });
            return new PurchaseAssistant(chatClient, purchaseWorkflow, store);
        }

        // The purchase workflow reads the whole conversation: the employee may describe the request in several messages.
        static string GetConversationText(IEnumerable<ChatMessage> messages) {
            IEnumerable<string> lines = messages
                .Where(PurchaseAssistant.IsConversation)
                .Select(message => (message.Role == ChatRole.User ? "Employee: " : "Assistant: ") + message.Text);
            return string.Join("\n", lines);
        }

        public ChatClientAgent CreatePoemAgent() {
            const string instructions =
                "You are a creative poet AI. Your task is to generate a short, lyrical poem (5-7 lines) " +
                "from a few keywords provided by the user.\n\n" +
                "Rules:\n" +
                "- The user will send 2-3 words separated by spaces or commas.\n" +
                "- Weave ALL provided keywords into the poem naturally.\n" +
                "- Use vivid imagery, optional rhyme, and pleasant rhythm.\n" +
                "- Output ONLY the poem text - no titles, no explanations, no extra commentary.";

            return chatClient.AsAIAgent(
                name: "Poem",
                instructions: instructions);
        }

        public ChatClientAgent CreateShakespeareanAgent() {
            const string instructions =
                "You are a literary AI that transforms text into the style of William Shakespeare.\n\n" +
                "Rules:\n" +
                "- Before rewriting, call the GetShakespeareanDictionary tool to retrieve a list of " +
                "authentic Elizabethan words and their meanings.\n" +
                "- Use as many words from the dictionary as naturally fit in the rewritten text.\n" +
                "- Rewrite the provided text using Elizabethan English (thee, thou, hath, doth, etc.).\n" +
                "- Preserve the original meaning and imagery of the text.\n" +
                "- Add dramatic flair, poetic cadence, and Shakespearean vocabulary.\n" +
                "- Output ONLY the rewritten text - no titles, no explanations, no extra commentary.";

            return chatClient.AsAIAgent(
                name: "Shakespearean",
                instructions: instructions,
                tools: [ShakespeareanTools.GetDictionaryTool()]);
        }

        public IChatClient CreateWeatherAgent(AIFunction weatherTool, string name) {
            return chatClient.AsBuilder()
                             .ConfigureOptions(opts => {
                                 opts.Tools = [weatherTool];
                                 opts.Instructions = WeatherAgentInstructions;
                             })
                             .UseFunctionInvocation(configure: opts => opts.TerminateOnUnknownCalls = true)
                             .Build();
        }

        public IChatClient CreateOrdersAgent(IList<AITool> ordersTools, string name) {
            return chatClient.AsBuilder()
                             .ConfigureOptions(opts => {
                                 opts.Tools = ordersTools;
                                 opts.Instructions = OrdersAgentInstructions;
                             })
                             .UseFunctionInvocation(configure: opts => opts.TerminateOnUnknownCalls = true)
                             .Build();
        }

        public static IChatResponseProvider CreateAGUIWeatherResponseProvider(
            HttpClient httpClient,
            string agUiEndpoint
        ) {
            var aguiChatClient = new AGUIChatClient(new(httpClient, agUiEndpoint));
            var agent = aguiChatClient.AsAIAgent(name: "weather-client", description: "AG-UI Weather Client Agent",
                instructions: null, tools: []);

            return agent.AsIChatResponseProvider();
        }

        static ChatOptions PrepareChatOptions(ChatOptions? options, ConversationContext context) {
            var opts = options?.Clone() ?? new ChatOptions();
            var originalFactory = opts.RawRepresentationFactory;

            var threadId = context.ThreadId ??= Guid.NewGuid().ToString("N");

            opts.RawRepresentationFactory = chatOptions => {
                var raw = originalFactory?.Invoke(chatOptions) as RunAgentInput ?? new RunAgentInput();

                raw.ThreadId = threadId;

                if(!string.IsNullOrEmpty(context.PreviousRunId)) {
                    raw.ParentRunId = context.PreviousRunId;
                }

                return raw;
            };

            return opts;
        }

        public static IChatResponseProvider CreateAGUIOrdersResponseProvider(
            HttpClient httpClient,
            string agUiEndpoint,
            ConversationContext conversationContext
        ) {
            var aguiChatClient = new AGUIChatClient(new(httpClient, agUiEndpoint));
            var agent = aguiChatClient.AsBuilder()
                                      .ConfigureOptions(opts => {
                                          var preparedOptions = PrepareChatOptions(opts, conversationContext);
                                          opts.RawRepresentationFactory = preparedOptions.RawRepresentationFactory;
                                      })
                                      .Build()
                                      .AsAIAgent(name: "orders-client", description: "AG-UI Orders Client Agent", instructions: null, tools: []);

            return agent.AsIChatResponseProvider();
        }

        public static IChatResponseProvider CreateAGUIHITLResponseProvider(
            HttpClient httpClient,
            string agUiEndpoint
        ) {
            var aguiChatClient = new AGUIChatClient(new(httpClient, agUiEndpoint));
            var orderChatClient = new OrderClientSideChatClient(aguiChatClient);
            var agent = orderChatClient.AsAIAgent(name: "hitl-client", description: "AG-UI HITL Client Agent", instructions: null, tools: []);

            return agent.AsIChatResponseProvider();
        }
    }
}
