// WDEmprunt.Api/Features/Prets/RemboursementModels.cs
using System.ComponentModel.DataAnnotations;

namespace WDEmprunt.Api.Features.Prets;

/// <summary>
/// Paramètres envoyés par le formulaire React (équivalent de la zone "Vos paramètres" dans WinDev).
/// </summary>
public record RemboursementRequest(
    [Range(typeof(decimal), "0.01", "1000000000", ErrorMessage = "Le montant du prêt doit être strictement supérieur à 0.")]
    decimal MontantPret,

    [Range(typeof(decimal), "0", "100", ErrorMessage = "Le taux annuel doit être compris entre 0 et 100 %.")]
    decimal TauxAnnuel,

    [Range(1, 50, ErrorMessage = "Le nombre d'années doit être compris entre 1 et 50.")]
    int NombreAnnees,

    [Required(ErrorMessage = "La date de première échéance est obligatoire.")]
    DateOnly PremiereEcheance
);

/// <summary>
/// Réponse complète renvoyée au frontend (indicateurs globaux + deux tableaux d'amortissement).
/// </summary>
public record RemboursementResponse(
    decimal Mensualite,
    decimal CoutPret,
    decimal MontantTotal,
    decimal PartInterets,
    IReadOnlyList<EcheanceMensuelleDto> EcheancierMensuel,
    IReadOnlyList<EcheanceAnnuelleDto> EcheancierAnnuel
);

/// <summary>
/// Ligne du tableau d'amortissement par mois.
/// </summary>
public record EcheanceMensuelleDto(
    int Numero,
    DateOnly Echeance,
    decimal Remboursement,
    decimal Interets,
    decimal Capital,
    decimal ResteDu,
    decimal InteretsCumules
);

/// <summary>
/// Ligne du tableau d'amortissement regroupé par année (blocs de 12 mois).
/// </summary>
public record EcheanceAnnuelleDto(
    int Numero,
    int Annee,
    decimal Remboursement,
    decimal Interets,
    decimal Capital,
    decimal ResteDu,
    decimal InteretsCumules
);
