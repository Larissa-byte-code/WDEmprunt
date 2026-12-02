// WDEmprunt.Api/Features/Placements/CalculateurPlacement.cs
namespace WDEmprunt.Api.Features.Placements;

/// <summary>
/// Service métier reproduisant l'onglet 3 de WinDev (FinValeurFuture avec versement en début de mois
/// et intérêts composés mensuellement, crédités à l'affichage chaque année).
/// </summary>
public sealed class CalculateurPlacement
{
    public PlacementResponse CalculerPlacement(PlacementRequest request)
    {
        int nombrePeriodes = request.NombreAnnees * 12;
        decimal tauxMensuel = request.TauxPlacement / 100m / 12m;

        var tableau = new List<EcheancePlacementDto>(nombrePeriodes);

        // Capital visible dans le tableau (n'intègre les intérêts qu'une fois par an)
        decimal capitalAffiche = request.CapitalInitial;

        // Valeur réelle capitalisée mois par mois (base de calcul des intérêts composés)
        decimal valeurCapitaliseeReelle = request.CapitalInitial;

        decimal interetsCumules = 0m;

        for (int i = 1; i <= nombrePeriodes; i++)
        {
            DateOnly dateEcheance = request.DateDepotInitial.AddMonths(i - 1);
            decimal capitalDebutMois = capitalAffiche;
            decimal versement = request.DepotMensuel;

            // Versement en début de période : le dépôt du mois produit immédiatement des intérêts
            valeurCapitaliseeReelle = (valeurCapitaliseeReelle + versement) * (1m + tauxMensuel);

            decimal interetsCreditesCeMois = 0m;

            // Tous les 12 mois (Nov 2027, Nov 2028...), on cristallise les intérêts composés de l'année
            if (i % 12 == 0)
            {
                decimal capitalAvantInterets = capitalDebutMois + versement;
                interetsCreditesCeMois = Arrondir(valeurCapitaliseeReelle - capitalAvantInterets);
                interetsCumules = Arrondir(interetsCumules + interetsCreditesCeMois);

                // Réalignement de la valeur réelle sur la valeur arrondie affichée pour l'année suivante
                valeurCapitaliseeReelle = Arrondir(capitalAvantInterets + interetsCreditesCeMois);
            }

            decimal capitalAcquis = Arrondir(capitalDebutMois + versement + interetsCreditesCeMois);

            tableau.Add(new EcheancePlacementDto(
                Numero: i,
                Echeance: dateEcheance,
                Capital: Arrondir(capitalDebutMois),
                Versement: Arrondir(versement),
                Interets: interetsCreditesCeMois,
                InteretsCumules: interetsCumules,
                CapitalAcquis: capitalAcquis
            ));

            capitalAffiche = capitalAcquis;
        }

        // Calcul des 3 indicateurs de synthèse en bas à gauche de l'écran WinDev
        decimal totalVersements = Arrondir(request.CapitalInitial + (request.DepotMensuel * nombrePeriodes));
        decimal montantAcquis = interetsCumules;
        decimal capitalFinal = Arrondir(totalVersements + montantAcquis);

        // Répartition pour le graphique secteur (12,1 % sur la capture WinDev)
        decimal partInterets = capitalFinal == 0m
            ? 0m
            : Math.Round((montantAcquis / capitalFinal) * 100m, 1, MidpointRounding.AwayFromZero);

        return new PlacementResponse(
            TotalVersements: totalVersements,
            MontantAcquis: montantAcquis,
            CapitalFinal: capitalFinal,
            PartInterets: partInterets,
            TableauPlacement: tableau
        );
    }

    private static decimal Arrondir(decimal valeur) =>
        Math.Round(valeur, 2, MidpointRounding.AwayFromZero);
}
