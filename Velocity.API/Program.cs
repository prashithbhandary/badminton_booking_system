using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;
using Velocity.API;
using Velocity.API.BackgroundServices;
using Velocity.API.Data;
using Velocity.API.Hubs;
using Velocity.API.Repositories.Implementations;
using Velocity.API.Repositories.Interfaces;
using Velocity.API.Services.Implementations;
using Velocity.API.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSignalR();
builder.Services.AddHttpClient(); // Add HttpClient for MapmyIndia API proxy

// Database
builder.Services.AddDbContext<VelocityDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// AutoMapper
builder.Services.AddAutoMapper(typeof(Program));

// **Register Repositories (Scoped lifetime)**
builder.Services.AddScoped<IBookingRepository, BookingRepository>();
builder.Services.AddScoped<ICourtRepository, CourtRepository>();
builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
builder.Services.AddScoped<IContentRepository, ContentRepository>();
builder.Services.AddScoped<IGalleryRepository, GalleryRepository>();

// **Register Services (Scoped lifetime)**
builder.Services.AddScoped<IBookingService, BookingService>();
builder.Services.AddScoped<IBookingHubService, BookingHubService>();
builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IContentService, ContentService>();
builder.Services.AddScoped<IGalleryService, GalleryService>();
        builder.Services.AddScoped<IFileUploadService, FileUploadService>();
        builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<IDashboardService, DashboardService>();
builder.Services.AddScoped<IAdminManagementService, AdminManagementService>();

// ✅ PHASE 3: Register Background Services
builder.Services.AddHostedService<BookingCleanupService>();
builder.Services.AddHostedService<BookingStatusUpdateService>();
builder.Services.AddHostedService<TokenCleanupService>();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200") // Angular dev server
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials() // REQUIRED for SignalR
              .SetIsOriginAllowed(origin => true); // Allow any origin during development
    });
});

// JWT Authentication
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["JwtSettings:Issuer"],
            ValidAudience = builder.Configuration["JwtSettings:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["JwtSettings:SecretKey"])),
            NameClaimType = ClaimTypes.NameIdentifier,
            RoleClaimType = ClaimTypes.Role
        };
    });

// Add logging
builder.Logging.ClearProviders();
builder.Logging.AddConsole();
builder.Logging.AddDebug();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "Badminton Booking API v1");
        options.RoutePrefix = string.Empty;
    });

    // ✅ Disable HTTPS redirect in development
    // app.UseHttpsRedirection(); // Comment this out for now
}
else
{
    app.UseHttpsRedirection(); // Only redirect in production
}

// Add this BEFORE app.Run() for testing
if (app.Environment.IsDevelopment())
{
    using (var scope = app.Services.CreateScope())
    {
        var context = scope.ServiceProvider.GetRequiredService<VelocityDbContext>();
        var test = new TestCourtQuery(context);

        Console.WriteLine("=== Running Tests ===");
        await test.TestCourtQueryAsync();
        await test.TestAvailabilityCheckAsync();
        await test.TestAutoCourtAssignmentAsync();
        Console.WriteLine("=== Tests Complete ===\n");
    }
}

// Serve static images from wwwroot/images
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new Microsoft.Extensions.FileProviders.PhysicalFileProvider(
        Path.Combine(builder.Environment.WebRootPath ?? Path.Combine(builder.Environment.ContentRootPath, "wwwroot"), "images")),
    RequestPath = "/images"
});

//app.UseHttpsRedirection();
app.UseCors("AllowAngularApp");
app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();
app.MapHub<BookingHub>("/bookingHub");
app.MapControllers();

app.Run();
