using Microsoft.AspNetCore.Mvc;

namespace Odyn.Controllers;

public class HomeController : Controller
{
    public IActionResult Index() => View();
    public IActionResult Error() => View();
}
