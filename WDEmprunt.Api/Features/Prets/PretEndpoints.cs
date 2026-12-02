// WDEmprunt.Api/Features/Prets/PretEndpoints.cs
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace WDEmprunt.Api.Features.Prets;

public static class PretEndpoints
{
    public static IEndpointRouteBuilder MapPretEndpoints(this IEndpointRouteBuilder app)
    {
        // Route Onglet 1 : Calcul de la mensualité à partir du capital
        app.MapPost("/api/prets/remboursement", (
            [FromBody] RemboursementRequest request,
            CalculateurPret calculateur) =>
        {
            if (!ValiderModele(request, out var errors))
                return Results.ValidationProblem(errors);

            return Results.Ok(calculateur.CalculerRemboursement(request));
        })
        .WithName("CalculerRemboursementPret")
        .Produces<RemboursementResponse>(StatusCodes.Status200OK)
        .ProducesValidationProblem();

        // Route Onglet 2 : Calcul du capital empruntable à partir de la mensualité
        app.MapPost("/api/prets/montant-empruntable", (
            [FromBody] MontantEmpruntableRequest request,
            CalculateurPret calculateur) =>
        {
            if (!ValiderModele(request, out var errors))
                return Results.ValidationProblem(errors);

            return Results.Ok(calculateur.CalculerMontantEmpruntable(request));
        })
        .WithName("CalculerMontantEmpruntable")
        .Produces<MontantEmpruntableResponse>(StatusCodes.Status200OK)
        .ProducesValidationProblem();

        return app;
    }

    /// <summary>
    /// Factorisation de la validation DataAnnotations pour éviter la duplication de code.
    /// </summary>
    private static bool ValiderModele<T>(T instance, out Dictionary<string, string[]> errors) where T : notnull
    {
        var context = new ValidationContext(instance);
        var results = new List<ValidationResult>();

        if (Validator.TryValidateObject(instance, context, results, validateAllProperties: true))
        {
            errors = [];
            return true;
        }

        errors = results
            .SelectMany(vr => vr.MemberNames.DefaultIfEmpty(string.Empty)
                .Select(member => new { Member = member, Message = vr.ErrorMessage ?? "Valeur invalide." }))
            .GroupBy(x => x.Member)
            .ToDictionary(g => g.Key, g => g.Select(x => x.Message).ToArray());

        return false;
    }
}
