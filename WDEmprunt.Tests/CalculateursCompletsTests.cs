// WDEmprunt.Tests/CalculateursCompletsTests.cs
using WDEmprunt.Api.Features.Placements;
using WDEmprunt.Api.Features.Prets;
using Xunit;

namespace WDEmprunt.Tests;

public class CalculateursCompletsTests
{
    [Fact]
    public void Onglet2_CalculerMontantEmpruntable_ReferenceWinDev_EstConforme()
    {
        // Paramètres capture 2 : 800 €/mois, 5 %, 20 ans, 01/12/2026
        var calculateur = new CalculateurPret();
        var request = new MontantEmpruntableRequest(
            Mensualite: 800m,
            TauxAnnuel: 5.00m,
            NombreAnnees: 20,
            PremiereEcheance: new DateOnly(2026, 12, 1)
        );

        MontantEmpruntableResponse result = calculateur.CalculerMontantEmpruntable(request);

        Assert.InRange(Math.Abs(result.MontantEmpruntable - 121_220m), 0m, 1m);
        Assert.InRange(Math.Abs(result.CoutPret - 70_780m), 0m, 1m);
        Assert.InRange(Math.Abs(result.MontantTotal - 192_000m), 0m, 1m);
        Assert.Equal(36.9m, result.PartInterets);
        Assert.Equal(0m, result.EcheancierMensuel[^1].ResteDu);
    }

    [Fact]
    public void Onglet3_CalculerPlacement_ReferenceWinDev_EstConforme()
    {
        // Paramètres capture 3 : 10 000 € initiaux, 200 €/mois, 3.50 %, 5 ans, 01/12/2026
        var calculateur = new CalculateurPlacement();
        var request = new PlacementRequest(
            CapitalInitial: 10_000m,
            DepotMensuel: 200m,
            TauxPlacement: 3.50m,
            NombreAnnees: 5,
            DateDepotInitial: new DateOnly(2026, 12, 1)
        );

        PlacementResponse result = calculateur.CalculerPlacement(request);

        Assert.Equal(22_000m, result.TotalVersements);
        Assert.InRange(Math.Abs(result.MontantAcquis - 3_041m), 0m, 1m);
        Assert.InRange(Math.Abs(result.CapitalFinal - 25_041m), 0m, 1m);
        Assert.Equal(12.1m, result.PartInterets);

        // Vérification de la 12ème ligne (Nov 2027) : capitalisation de 402 €
        EcheancePlacementDto douziemeMois = result.TableauPlacement[11];
        Assert.Equal(new DateOnly(2027, 11, 1), douziemeMois.Echeance);
        Assert.InRange(Math.Abs(douziemeMois.Interets - 402m), 0m, 1m);
        Assert.InRange(Math.Abs(douziemeMois.CapitalAcquis - 12_802m), 0m, 1m);
    }
}
