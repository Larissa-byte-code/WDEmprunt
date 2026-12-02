// WDEmprunt.Api/Features/Placements/PlacementEndpoints.cs
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace WDEmprunt.Api.Features.Placements;

public static class PlacementEndpoints
{
    public static IEndpointRouteBuilder MapPlacementEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/placements/rapport", (
            [FromBody] PlacementRequest request,
            CalculateurPlacement calculateur) =>
        {
            var context = new ValidationContext(request);
            var results = new List<ValidationResult>();

            if (!Validator.TryValidateObject(request, context, results, validateAllProperties: true))
            {
                var errors = results
                    .SelectMany(vr => vr.MemberNames.DefaultIfEmpty(string.Empty)
                        .Select(member => new { Member = member, Message = vr.ErrorMessage ?? "Valeur invalide." }))
                    .GroupBy(x => x.Member)
                    .ToDictionary(g => g.Key, g => g.Select(x => x.Message).ToArray());

                return Results.ValidationProblem(errors);
            }

            return Results.Ok(calculateur.CalculerPlacement(request));
        })
        .WithName("CalculerRapportPlacement")
        .Produces<PlacementResponse>(StatusCodes.Status200OK)
        .ProducesValidationProblem();

        return app;
    }
}
