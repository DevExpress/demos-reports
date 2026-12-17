using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Razor;

namespace AspNetCoreDemos.DemoShell {

    public static class DemoUtils {
        public static bool DISPLAY_CODE = true;
        public static bool SIMULATOR_NO_BORDER = false;
        public static string PRODUCT_CSS_BUNDLE_NAME = null;
        public static string PRODUCT_THEME_CSS_TEMPLATE = null;
        public static string DEFAULT_THEME = null;
        public static Func<Demo, bool> DISPLAY_CODE_FUNC;
        public static bool DISPLAY_BREADCRUMB = true;
        public static string SUITE_NAME = "ASP.NET Core Controls";

        const string AccentedThemePrefix = "fluent-next.";
        const string AccentWithOwnStylesheet = "blue";
        public const string CustomAccent = "custom";

        static readonly Regex ThemeName = new Regex(@"\A[a-z0-9]+(?:[.-][a-z0-9]+)*\z", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
        static readonly Regex CustomAccentColor = new Regex(@"\A[0-9a-f]{6}\z", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

        public static void SetLayout(IRazorPage page) {
            if(IsNavigationEnabled(page.ViewContext.HttpContext))
                page.Layout = "~/DemoShell/Views/_LayoutNavigation.cshtml";
            else
                page.Layout = "~/DemoShell/Views/_Layout.cshtml";
        }

        public static string GetCurrentTheme(HttpContext http) {
            var theme = http.Request.Query["theme"].ToString();

            if(ThemeName.IsMatch(theme) && !http.Items.ContainsKey("ignoreTheme"))
                return theme;

            return string.IsNullOrEmpty(DEFAULT_THEME) ? "light" : DEFAULT_THEME;
        }

        public static string GetCurrentAccent(HttpContext http) {
            var theme = GetCurrentTheme(http);

            if(!theme.StartsWith(AccentedThemePrefix, StringComparison.OrdinalIgnoreCase))
                return null;

            var accent = theme.Substring(AccentedThemePrefix.Length).Split('.').First().ToLowerInvariant();

            return string.Equals(accent, AccentWithOwnStylesheet, StringComparison.OrdinalIgnoreCase)
                ? null
                : accent;
        }

        public static string GetCurrentThemeStylesheet(HttpContext http) {
            var theme = GetCurrentTheme(http);
            var accent = GetCurrentAccent(http);

            if(accent == null)
                return theme.StartsWith(AccentedThemePrefix, StringComparison.OrdinalIgnoreCase) ? theme.ToLowerInvariant() : theme;

            return AccentedThemePrefix
                + AccentWithOwnStylesheet
                + theme.Substring(AccentedThemePrefix.Length + accent.Length).ToLowerInvariant();
        }

        public static string GetCustomAccentColor(HttpContext http) {
            if(!string.Equals(GetCurrentAccent(http), CustomAccent, StringComparison.OrdinalIgnoreCase))
                return null;

            var color = http.Request.Query["accentColor"].ToString();
            return CustomAccentColor.IsMatch(color ?? string.Empty) ? "#" + color.ToLowerInvariant() : null;
        }

        public static string GetCurrentDevice(HttpContext http) {
            var device = http.Request.Query["device"];
            if(device == "mobile")
                return "iPhone";

            return "desktop";
        }

        public static bool IsNavigationEnabled(HttpContext http) {
            return !http.Request.Query.ContainsKey("onlyview");
        }

        public static string KeepQueryString(string urlWithoutQueryString, HttpRequest req, IReadOnlyDictionary<string, string> additionalQuery, params string[] names) {
            var query = new QueryString();
            foreach(var kvp in additionalQuery ?? Enumerable.Empty<KeyValuePair<string, string>>()) {
                query = query.Add(kvp.Key, kvp.Value);
            }
            foreach(var name in names) {
                if(req.Query.ContainsKey(name))
                    query = query.Add(name, req.Query[name]);
            }

            if(query.HasValue)
                return urlWithoutQueryString + query;

            return urlWithoutQueryString;
        }
    }

}
