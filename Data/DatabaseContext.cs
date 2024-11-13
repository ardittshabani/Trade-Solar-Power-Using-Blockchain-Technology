using Blockchain_Application.Models;
using Microsoft.EntityFrameworkCore;

namespace Blockchain_Application.Data
{
	public class DatabaseContext : DbContext
	{
		public DatabaseContext(DbContextOptions<DatabaseContext> options) : base(options) { }

		public DbSet<User> Users { get; set; }
		public DbSet<Trade> Trades { get; set; }
		public DbSet<Rating> Ratings { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			modelBuilder.Entity<Trade>()
				.HasOne(t => t.Seller)
				.WithMany(u => u.Trades)
				.HasForeignKey(t => t.SellerId)
				.OnDelete(DeleteBehavior.Restrict);

			modelBuilder.Entity<Trade>()
				.HasOne(t => t.Buyer)
				.WithMany()
				.HasForeignKey(t => t.BuyerId)
				.OnDelete(DeleteBehavior.Restrict);

			modelBuilder.Entity<Rating>()
				.HasOne(r => r.User)
				.WithMany(u => u.Ratings)
				.HasForeignKey(r => r.UserId);

			modelBuilder.Entity<Rating>()
				.HasOne(r => r.Trade)
				.WithMany()
				.HasForeignKey(r => r.TradeId);
		}
	}
}
