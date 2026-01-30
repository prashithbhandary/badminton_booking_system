using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;

namespace Velocity.API.Repositories.Implementations
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly VelocityDbContext _context;

        public CustomerRepository(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<Customer?> GetByPhoneAsync(string phone)
        {
            return await _context.Customers
                .FirstOrDefaultAsync(c => c.Phone == phone);
        }

        public async Task<Customer?> GetByEmailAsync(string email)
        {
            return await _context.Customers
                .FirstOrDefaultAsync(c => c.Email == email);
        }

        public async Task<Customer> CreateAsync(Customer customer)
        {
            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();
            return customer;
        }

        public async Task UpdateAsync(Customer customer)
        {
            _context.Customers.Update(customer);
            await _context.SaveChangesAsync();
        }

        public async Task IncrementBookingCountAsync(int customerId)
        {
            var customer = await _context.Customers.FindAsync(customerId);
            if (customer != null)
            {
                customer.TotalBookings++;
                await _context.SaveChangesAsync();
            }
        }
    }
}
