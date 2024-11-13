using Blockchain_Application.Data;
using Blockchain_Application.Models;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;

namespace Blockchain_Application.Services
{
	public class UserService
	{
		private readonly DatabaseContext _context;

		public UserService(DatabaseContext context)
		{
			_context = context;
		}

		public async Task<User> RegisterUserAsync(string username, string password)
		{
			var hashedPassword = HashPassword(password);
			var user = new User { Username = username, PasswordHash = hashedPassword };
			_context.Users.Add(user);
			await _context.SaveChangesAsync();
			return user;
		}

		public async Task<User> LoginUserAsync(string username, string password)
		{
			var hashedPassword = HashPassword(password);
			return await _context.Users
				.FirstOrDefaultAsync(u => u.Username == username && u.PasswordHash == hashedPassword);
		}

		private string HashPassword(string password)
		{
			using var sha = SHA256.Create();
			var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
			return Convert.ToBase64String(bytes);
		}
	}
}
