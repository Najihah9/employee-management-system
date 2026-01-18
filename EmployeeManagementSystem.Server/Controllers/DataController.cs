using EmployeeManagementSystem.Server.Constants;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementSystem.Server.Controllers
{
    [Route("api")]
    public class DataController : Controller
    {
        [HttpGet("departments")]
        public IActionResult GetDepartments()
        {
            return Ok(DepartmentConstant.Departments);
        }

        [HttpGet("positions")]
        public IActionResult GetPositions()
        {
            return Ok(PositionConstant.Positions);
        }
    }
}
