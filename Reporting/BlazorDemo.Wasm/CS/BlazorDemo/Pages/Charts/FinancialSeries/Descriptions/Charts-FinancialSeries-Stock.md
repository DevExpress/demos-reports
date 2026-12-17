Stock series visualize how stock prices change over time. For each data point, the vertical line represents the price range, with its bottom and top indicating low and high prices. The left tick marks the opening price, while the right tick marks the closing price.

Follow the steps below to create a stock series:
1. Use the [DxChart.Data](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChart-1.Data) property to specify a data source.
2. Add a [DxChartStockSeries](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartStockSeries-3) object to chart markup.
3. Use the series [ArgumentField](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartXYSeries-4.ArgumentField) property to specify the data source field which supplies arguments for series points.
4. Use series [OpenField](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartFinancialSeries-1.OpenField), [HighField](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartFinancialSeries-1.HighField), [LowField](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartFinancialSeries-1.LowField), and [CloseField](https://docs.devexpress.com/Blazor/DevExpress.Blazor.DxChartFinancialSeries-1.CloseField) properties to specify data source fields which contain open, high, low, and close prices.

This demo leverages built-in APIs to implement accessibility-friendly zoom and pan operations. Click toolbar items to zoom/pan the chart plane or reset axis visual range.
