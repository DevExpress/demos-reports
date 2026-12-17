using System;

namespace BlazorDemo.Services {
    internal class DemoStaticResourceService : IDemoStaticResourceService {
        public string GetUrlWithVersion(string url) {
            return url;
        }
    }
}
