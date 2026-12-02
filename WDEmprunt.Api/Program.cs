// WDEmprunt.Api/Program.cs
using WDEmprunt.Api.Features.Placements;
using WDEmprunt.Api.Features.Prets;

var builder = WebApplication.CreateBuilder(args);

// Enregistrement des deux calculateurs métiers (Singleton car sans état)
builder.Services.AddSingleton<CalculateurPret>();
builder.Services.AddSingleton<CalculateurPlacement>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseCors("ReactFrontend");
}

app.UseHttpsRedirection();

// Montage des 3 endpoints correspondant aux 3 onglets WinDev
app.MapPretEndpoints();
app.MapPlacementEndpoints();

app.Run();
