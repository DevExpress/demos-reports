<div class="alert dxbl-alert alert-primary" role="alert">AI services used for this demo have been rate limited. As such, you may experience performance-related delays when exploring the capabilities of DevExpress AI-powered Extensions.
<br />When connected to your own AI model/service without rate limits, DevExpress AI-powered Extensions will perform seamlessly, without artificial delays.</div>

This demo incorporates AI-powered Smart Paste into the DevExpress Blazor Grid. The Smart Paste feature simplifies data entry scenarios when information is copied from external sources. It parses unstructured text (such as email content or free-form notes) and automatically populates form fields with extracted values.

To try Smart Paste in action, select a sample message and click **Copy to Clipboard**. Then start editing the **Chai** data row (or add a new row) and click the **Smart Paste** button in the command column. Review populated values and click **Save** to apply changes.

To replicate Smart Paste in your Blazor project, you must:

1. Register the desired AI service in your application. Select the approach that best fits your needs:

    * [Use the DevExpress Template Kit](https://docs.devexpress.com/Blazor/405228/ai-powered-extensions) to create a new project with pre-configured AI services and NuGet packages.
    * [Integrate](https://docs.devexpress.com/Blazor/405228/ai-powered-extensions#manual-ai-services-integration) the desired AI service into your existing application.

2. Register the following namespace in the _Components/Imports.razor_ file or in your Razor file: [DevExpress.AIIntegration.Blazor](https://docs.devexpress.com/Blazor/DevExpress.AIIntegration.Blazor).
3. Create a component that inherits from `SmartPasteBase`. Override base methods to process the data object. Review the following code tab for implementation details: `AI-Grid-SmartPaste-Button.razor`.
4. Place the descendant component in the Grid's edit row or edit form. Pass the edit model to the Smart Paste component.
5. Write your own code to obtain source text (for example, from an editor, clipboard, file, or external system).
6. Add a button that calls the `SmartPasteAsync` method. You can use `ItemDescriptions` and `PromptAugmentation` properties to improve extraction accuracy.

**Note:** DevExpress AI-powered extensions follow the "bring your own key" principle. DevExpress does not offer a REST API and does not ship any built-in LLMs/SLMs. You need an active Azure/Open AI subscription to obtain the REST API endpoint, key, and model deployment name. These variables must be specified at application startup to register AI clients and enable DevExpress AI-powered extensions in your application.
