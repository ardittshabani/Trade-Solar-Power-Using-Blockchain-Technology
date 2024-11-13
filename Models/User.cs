using System.Diagnostics;

namespace Blockchain_Application.Models
{
	public class User
	{
		public int UserId { get; set; }
		public string Username { get; set; }
		public string PasswordHash { get; set; }
		public string? Name { get; set; }
		public string? Email { get; set; }
		public string? WalletAddress { get; set; }
		public ICollection<Trade>? Trades { get; set; }
		public ICollection<Rating>? Ratings { get; set; }
	}
}
