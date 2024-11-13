using Blockchain_Application.Models;
using Blockchain_Application.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Blockchain_Application.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class UserController : ControllerBase
	{
		private readonly UserService _userService;
		private readonly TokenService _tokenService;

		public UserController(UserService userService, TokenService tokenService)
		{
			_userService = userService;
			_tokenService = tokenService;
		}

		[HttpPost("register")]
		public async Task<IActionResult> Register([FromBody] RegisterRequest request)
		{
			var user = await _userService.RegisterUserAsync(request.Username, request.Password);
			return Ok(new { UserId = user.UserId, Username = user.Username });
		}

		[HttpPost("login")]
		public async Task<IActionResult> Login([FromBody] LoginRequest request)
		{
			var user = await _userService.LoginUserAsync(request.Username, request.Password);
			if (user == null)
				return Unauthorized();

			var token = _tokenService.GenerateToken(user);
			return Ok(new { Token = token });
		}
	}
}
