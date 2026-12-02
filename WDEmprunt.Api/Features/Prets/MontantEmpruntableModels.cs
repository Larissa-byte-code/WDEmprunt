// WDEmprunt.Api/Features/Prets/MontantEmpruntableModels.cs
using System.ComponentModel.DataAnnotations;

namespace WDEmprunt.Api.Features.Prets;

/// <summary>
/// Paramètres d'entrée de l'onglet 2 : l'utilisateur part de la mensualité qu'il peut payer.
/// </summary>
public record MontantEmpruntableRequest(
    [Range(typeof(decimal), "0.01", "10000000", ErrorMessage = "La mensualité doit être strictement supérieure à 0.")]
    decimal Mensualite,

    [Range(typeof(decimal), "0", "100", ErrorMessage = "Le taux annuel doit être compris entre 0 et 100 %.")]
    decimal TauxAnnuel,

    [Range(1, 50, ErrorMessage = "Le nombre d'années doit être compris entre 1 et 50.")]
    int NombreAnnees,

    [Required(ErrorMessage = "La date de première échéance est obligatoire.")]
    DateOnly PremiereEcheance
);

/// <summary>
/// Réponse de l'onglet 2 : retourne le capital empruntable ainsi que les deux tableaux d'amortissement.
/// </summary>
public record MontantEmpruntableResponse(
    decimal MontantEmpruntable,
    decimal CoutPret,
    decimal MontantTotal,
    decimal PartInterets,
    IReadOnlyList<EcheanceMensuelleDto> EcheancierMensuel,
    IReadOnlyList<EcheanceAnnuelleDto> EcheancierAnnuel
);
