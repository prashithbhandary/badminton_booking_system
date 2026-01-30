using Velocity.API.Models;

namespace Velocity.API.Repositories.Interfaces
{
    public interface ICustomerRepository
    {
        Task<Customer?> GetByPhoneAsync(string phone);
        Task<Customer?> GetByEmailAsync(string email);
        Task<Customer> CreateAsync(Customer customer);
        Task UpdateAsync(Customer customer);
        Task IncrementBookingCountAsync(int customerId);
    }
}
