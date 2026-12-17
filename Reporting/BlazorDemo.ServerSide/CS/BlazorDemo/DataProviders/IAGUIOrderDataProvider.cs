using System.Collections.Generic;
using BlazorDemo.Data;

namespace BlazorDemo.DataProviders;

public interface IAGUIOrderDataProvider {
    public IEnumerable<OrderDetails> GetData();
}
