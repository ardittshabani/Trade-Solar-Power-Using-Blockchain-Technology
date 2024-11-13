namespace Blockchain_Application.Models
{
	public class Rating
	{
		public int RatingId { get; set; }
		public int UserId { get; set; }
		public int TradeId { get; set; }
		public int RatingValue { get; set; }  // Example: Rating out of 5
		public string Review { get; set; }
		public User User { get; set; }
		public Trade Trade { get; set; }
	}
}
