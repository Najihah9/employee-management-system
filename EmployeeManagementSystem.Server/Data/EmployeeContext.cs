using Microsoft.EntityFrameworkCore;
using EmployeeManagementSystem.Server.Models;

namespace EmployeeManagementSystem.Server.Data
{
    public class EmployeeContext : DbContext
    {
        public EmployeeContext(DbContextOptions<EmployeeContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }
    }
}
