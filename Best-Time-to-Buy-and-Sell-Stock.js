1/**
2 * @param {number[]} prices
3 * @return {number}
4 */
5var maxProfit = function(prices) {
6    let minPrice = Infinity;
7    let maxProfit = 0;
8
9    for (let i = 0; i < prices.length; i++) {
10        if (prices[i] < minPrice) {
11            minPrice = prices[i];
12        } else if (prices[i] - minPrice > maxProfit) {
13            maxProfit = prices[i] - minPrice;
14        }
15    }
16
17    return maxProfit;
18};