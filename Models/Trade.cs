namespace Blockchain_Application.Models
{
	public class Trade
	{
		public int TradeId { get; set; }
		public int SellerId { get; set; }
		public int BuyerId { get; set; }
		public double EnergyAmount { get; set; }
		public double Price { get; set; }
		public string Status { get; set; }  // Example values: "Pending", "Completed", "Cancelled"
		public DateTime TradeDate { get; set; }
		public User Seller { get; set; }
		public User Buyer { get; set; }
	}
}
