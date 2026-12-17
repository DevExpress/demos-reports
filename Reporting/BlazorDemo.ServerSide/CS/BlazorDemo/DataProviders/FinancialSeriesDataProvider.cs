using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using BlazorDemo.Data;
using DevExpress.Data.Utils;

namespace BlazorDemo.DataProviders.Implementation {
    public class FinancialSeriesDataProvider : IFinancialSeriesDataProvider {
        const double MidPrice = 130;

        const double DaysTrendAmplitude = 40d;
        const double DaysNoise = 48d;
        const double DaysMinCandleHeight = 20d;

        const double MinutesTrendAmplitude = 3d;
        const double MinutesNoise = 3.6d;
        const double MinutesMinCandleHeight = 1.6d;

        static double GetTrendValue(double progress, double amplitude) {
            return MidPrice + amplitude * Math.Sin(2 * Math.PI * progress);
        }

        static StockDataPoint GeneratePoint(DateTime dateTime, double baseValue, NonCryptographicRandom random, double noise, double minCandleHeight) {
            double open = baseValue + (random.NextDouble() - 0.5) * noise;
            double close = open + (random.NextDouble() - 0.5) * noise;
            double high = Math.Max(open, close) + random.NextDouble() * noise * 0.5;
            double low = Math.Min(open, close) - random.NextDouble() * noise * 0.5;
            double height = high - low;
            if(height < minCandleHeight) {
                double extra = (minCandleHeight - height) / 2;
                high += extra;
                low -= extra;
            }
            return new StockDataPoint(dateTime, open, high, low, close);
        }

        IEnumerable<StockDataPoint> GeneratePointsByMinutes() {
            NonCryptographicRandom random = new NonCryptographicRandom(28);
            List<StockDataPoint> points = new List<StockDataPoint>();
            DateTime today = DateTime.Now.Date;
            DateTime startDateTime = today.AddMinutes(-90);
            DateTime endDateTime = today;
            double totalTicks = (endDateTime - startDateTime).Ticks;
            for(DateTime currentDateTime = startDateTime; currentDateTime < endDateTime; currentDateTime = currentDateTime.AddSeconds(2)) {
                double progress = (currentDateTime - startDateTime).Ticks / totalTicks;
                double trend = GetTrendValue(progress, MinutesTrendAmplitude);
                points.Add(GeneratePoint(currentDateTime, trend, random, MinutesNoise, MinutesMinCandleHeight));
            }
            return points;
        }
        IEnumerable<StockDataPoint> GeneratePointsByDays() {
            NonCryptographicRandom random = new NonCryptographicRandom(28);
            List<StockDataPoint> points = new List<StockDataPoint>();
            DateTime today = DateTime.Now.Date;
            DateTime startDateTime = today.AddDays(-90);
            DateTime endDateTime = today;
            double totalTicks = (endDateTime - startDateTime).Ticks;
            DateTime currentDateTime = startDateTime;
            while(currentDateTime < endDateTime) {
                double progress = (currentDateTime - startDateTime).Ticks / totalTicks;
                double trend = GetTrendValue(progress, DaysTrendAmplitude);
                points.Add(GeneratePoint(currentDateTime, trend, random, DaysNoise, DaysMinCandleHeight));
                if(currentDateTime.DayOfWeek == DayOfWeek.Friday) {
                    currentDateTime = currentDateTime.AddDays(3);
                } else {
                    currentDateTime = currentDateTime.AddDays(1);
                }
            }
            return points;
        }

        public Task<IEnumerable<StockDataPoint>> GenerateByMinutes() {
            return Task.Run(GeneratePointsByMinutes);
        }

        public Task<IEnumerable<StockDataPoint>> GenerateByDays() {
            return Task.Run(GeneratePointsByDays);
        }
    }
}
