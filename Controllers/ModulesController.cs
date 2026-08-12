using Microsoft.AspNetCore.Mvc;

namespace Odyn.Controllers;

public class ModulesController : Controller
{
    private static readonly HashSet<string> ModuleCodes = new(StringComparer.OrdinalIgnoreCase)
    {
        "CFG", "CA", "AUD", "DOC", "PER", "PLA", "TER", "PAC", "EHM", "SER",
        "AGE", "STC", "EMG", "COM", "NOT", "PGE", "INV", "ACT", "CAB", "ING",
        "FAC", "FIN", "REP"
    };

    [HttpGet("/modulos/{code}")]
    public IActionResult Detail(string code)
    {
        var normalizedCode = code.ToUpperInvariant();
        if (!ModuleCodes.Contains(normalizedCode)) return NotFound();

        ViewData["ModuleCode"] = normalizedCode;
        return View();
    }
}
