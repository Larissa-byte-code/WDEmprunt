// WDEmprunt.Api/Features/Placements/PlacementModels.cs
using System.ComponentModel.DataAnnotations;

namespace WDEmprunt.Api.Features.Placements;

/// <summary>
/// Paramètres d'entrée de l'onglet 3 : simulation d'épargne avec versements mensuels.
/// </summary>
public record PlacementRequest(
    [Range(typeof(decimal), "0", "1000000000", ErrorMessage = "Le capital initial doit être positif ou nul.")]
    decimal CapitalInitial,

    [Range(typeof(decimal), "0", "10000000", ErrorMessage = "Le dépôt mensuel doit être positif ou nul.")]
    decimal DepotMensuel,

    [Range(typeof(decimal), "0", "100", ErrorMessage = "Le taux de placement doit être compris entre 0 et 100 %.")]
    decimal TauxPlacement,

    [Range(1, 50, ErrorMessage = "Le nombre d'années doit être compris entre 1 et 50.")]
    int NombreAnnees,

    [Required(ErrorMessage = "La date du dépôt initial est obligatoire.")]
    DateOnly DateDepotInitial
);

/// <summary>
/// Réponse de l'onglet 3 : indicateurs de synthèse + tableau d'évolution mensuel.
/// </summary>
public record PlacementResponse(
    decimal TotalVersements,
    decimal MontantAcquis,
    decimal CapitalFinal,
    decimal PartInterets,
    IReadOnlyList<EcheancePlacementDto> TableauPlacement
);

/// <summary>
/// Ligne du tableau d'amortissement/épargne (TABLE_PLACEMENT dans WinDev).
/// </summary>
public record EcheancePlacementDto(
    int Numero,
    DateOnly Echeance,
    decimal Capital,
    decimal Versement,
    decimal Interets,
    decimal InteretsCumules,
    decimal CapitalAcquis
);
