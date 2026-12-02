// WDEmprunt.Api/Features/Prets/CalculateurPret.cs
namespace WDEmprunt.Api.Features.Prets;

/// <summary>
/// Service métier sans état reproduisant les calculs d'amortissement de WinDev.
/// Utilise exclusivement le type 'decimal' (128 bits) pour garantir une précision comptable exacte
/// sans les erreurs d'arrondi inhérentes aux nombres à virgule flottante ('double').
/// </summary>
public sealed class CalculateurPret
{
    /// <summary>
    /// Calcule la mensualité constante, le coût total du crédit et génère les tableaux
    /// d'amortissement mensuel et annuel à partir des paramètres du prêt.
    /// </summary>
    public RemboursementResponse CalculerRemboursement(RemboursementRequest request)
    {
        // =========================================================================
        // ÉTAPE 1 : CONVERSION DES PARAMÈTRES EN PÉRIODES MENSUELLES
        // =========================================================================
        // Exemple : 20 ans = 240 mensualités (n)
        int nombrePeriodes = request.NombreAnnees * 12;

        // Conversion du taux annuel en pourcentage vers un taux mensuel décimal (r)
        // Exemple : 5 % -> 5 / 100 / 12 = 0,004166666...
        decimal tauxMensuel = request.TauxAnnuel / 100m / 12m;

        // =========================================================================
        // ÉTAPE 2 : CALCUL DE LA MENSUALITÉ CONSTANTE (Équivalent FinValRemboursement)
        // =========================================================================
        // Formule financière standard d'annuité constante : M = P * r / (1 - (1 + r)^-n)
        // Cas particulier : si le taux est de 0 %, on évite la division par zéro en divisant
        // simplement le capital par le nombre de mois.
        decimal mensualiteBrute = tauxMensuel == 0m
            ? request.MontantPret / nombrePeriodes
            : request.MontantPret * tauxMensuel / (1m - PuissanceDecimal(1m + tauxMensuel, -nombrePeriodes));

        // Arrondi à 2 décimales pour obtenir le montant réel prélevé chaque mois (ex: 989,93 €)
        decimal mensualite = Arrondir(mensualiteBrute);

        // =========================================================================
        // ÉTAPE 3 : INITIALISATION DES LISTES ET DES COMPTEURS
        // =========================================================================
        // Pré-allocation de la capacité exacte des listes pour optimiser la mémoire
        var echeancierMensuel = new List<EcheanceMensuelleDto>(nombrePeriodes);
        var echeancierAnnuel = new List<EcheanceAnnuelleDto>(request.NombreAnnees);

        // Au départ (mois 0), le capital restant dû est égal au montant total emprunté
        decimal resteDu = request.MontantPret;
        decimal interetsCumules = 0m;

        // Accumulateurs temporaires remis à zéro tous les 12 mois pour le tableau annuel
        decimal remboursementAnnuel = 0m;
        decimal interetsAnnuels = 0m;
        decimal capitalAnnuel = 0m;

        // =========================================================================
        // ÉTAPE 4 : GÉNÉRATION DE L'ÉCHÉANCIER MOIS PAR MOIS (Équivalent FinEchéancier)
        // =========================================================================
        for (int i = 1; i <= nombrePeriodes; i++)
        {
            // Calcul de la date de l'échéance courante (i - 1 car la 1ère est à +0 mois)
            DateOnly dateEcheance = request.PremiereEcheance.AddMonths(i - 1);

            // Les intérêts du mois sont calculés uniquement sur le capital qu'il reste à rembourser
            decimal interetsPeriode = Arrondir(resteDu * tauxMensuel);

            decimal capitalPeriode;
            decimal remboursementPeriode;

            // GESTION DE LA DERNIÈRE ÉCHÉANCE :
            // À cause des arrondis à 2 décimales effectués chaque mois, il reste souvent quelques
            // centimes d'écart à la fin. La dernière mensualité solde exactement le reste dû
            // pour garantir que le prêt termine à 0,00 €.
            if (i == nombrePeriodes)
            {
                capitalPeriode = resteDu;
                remboursementPeriode = Arrondir(capitalPeriode + interetsPeriode);
                resteDu = 0m;
            }
            else
            {
                // Cas standard (mois 1 à n-1) :
                // La part de capital amorti est ce qu'il reste de la mensualité une fois les intérêts payés
                remboursementPeriode = mensualite;
                capitalPeriode = Arrondir(remboursementPeriode - interetsPeriode);
                resteDu = Arrondir(resteDu - capitalPeriode);
            }

            // Mise à jour des cumuls globaux et des sous-totaux de l'année en cours
            interetsCumules = Arrondir(interetsCumules + interetsPeriode);
            remboursementAnnuel = Arrondir(remboursementAnnuel + remboursementPeriode);
            interetsAnnuels = Arrondir(interetsAnnuels + interetsPeriode);
            capitalAnnuel = Arrondir(capitalAnnuel + capitalPeriode);

            // Enregistrement de la ligne dans le tableau mensuel
            echeancierMensuel.Add(new EcheanceMensuelleDto(
                Numero: i,
                Echeance: dateEcheance,
                Remboursement: remboursementPeriode,
                Interets: interetsPeriode,
                Capital: capitalPeriode,
                ResteDu: resteDu,
                InteretsCumules: interetsCumules
            ));

            // REGROUPEMENT ANNUEL (Équivalent de "SI modulo(i, 12) = 0" dans WinDev) :
            // Tous les 12 mois, on fige une ligne récapitulative dans le tableau annuel
            if (i % 12 == 0)
            {
                echeancierAnnuel.Add(new EcheanceAnnuelleDto(
                    Numero: i / 12,
                    Annee: dateEcheance.Year, // Prend l'année civile de la 12ème échéance du bloc
                    Remboursement: remboursementAnnuel,
                    Interets: interetsAnnuels,
                    Capital: capitalAnnuel,
                    ResteDu: resteDu,
                    InteretsCumules: interetsCumules
                ));

                // Remise à zéro des compteurs annuels pour l'année suivante
                remboursementAnnuel = 0m;
                interetsAnnuels = 0m;
                capitalAnnuel = 0m;
            }
        }

        // =========================================================================
        // ÉTAPE 5 : CALCUL DES INDICATEURS DE SYNTHÈSE ET DU GRAPHIQUE SECTEUR
        // =========================================================================
        // Le coût total du crédit correspond à la somme de tous les intérêts versés
        decimal coutPret = interetsCumules;

        // Montant total remboursé à la banque = Capital emprunté + Intérêts
        decimal montantTotal = Arrondir(request.MontantPret + coutPret);

        // Pourcentage que représentent les intérêts dans le coût global (pour le camembert)
        // Arrondi à 1 décimale (ex: 36,9 %)
        decimal partInterets = montantTotal == 0m
            ? 0m
            : Math.Round((coutPret / montantTotal) * 100m, 1, MidpointRounding.AwayFromZero);

        return new RemboursementResponse(
            Mensualite: mensualite,
            CoutPret: coutPret,
            MontantTotal: montantTotal,
            PartInterets: partInterets,
            EcheancierMensuel: echeancierMensuel,
            EcheancierAnnuel: echeancierAnnuel
        );
    }

    /// <summary>
    /// Arrondit un montant financier à 2 décimales selon la règle commerciale standard
    /// (0,005 devient 0,01), identique à la fonction Arrondi(..., 2) de WinDev.
    /// </summary>
    private static decimal Arrondir(decimal valeur) =>
        Math.Round(valeur, 2, MidpointRounding.AwayFromZero);

    /// <summary>
    /// Calcule (baseValue ^ exposant) directement sur le type 'decimal'.
    /// Nécessaire car Math.Pow() en C# n'accepte que des 'double', ce qui ferait perdre
    /// de la précision sur des prêts de longue durée.
    /// Utilise l'algorithme d'exponentiation rapide (complexité O(log n)).
    /// </summary>
    private static decimal PuissanceDecimal(decimal baseValue, int exposant)
    {
        if (exposant == 0) return 1m;

        bool estNegatif = exposant < 0;
        long expAbs = Math.Abs((long)exposant);
        decimal resultat = 1m;
        decimal facteur = baseValue;

        // Décomposition binaire de l'exposant pour multiplier efficacement
        while (expAbs > 0)
        {
            if ((expAbs & 1) == 1)
            {
                resultat *= facteur;
            }
            facteur *= facteur;
            expAbs >>= 1;
        }

        // Si l'exposant était négatif (ex: (1 + r)^-240), on retourne l'inverse : 1 / résultat
        return estNegatif ? 1m / resultat : resultat;
    }
    // WDEmprunt.Api/Features/Prets/CalculateurPret.cs (Méthode à ajouter dans la classe CalculateurPret)

    /// <summary>
    /// Onglet 2 (Équivalent FinMontantEmpruntable) : Calcule le capital maximum empruntable
    /// à partir d'une mensualité cible, puis génère l'échéancier complet.
    /// </summary>
    public MontantEmpruntableResponse CalculerMontantEmpruntable(MontantEmpruntableRequest request)
    {
        int nombrePeriodes = request.NombreAnnees * 12;
        decimal tauxMensuel = request.TauxAnnuel / 100m / 12m;

        // Formule inverse de l'annuité constante : P = M * (1 - (1 + r)^-n) / r
        // Si le taux vaut 0 %, le capital empruntable est simplement Mensualité * Nombre de mois
        decimal montantEmpruntableBrut = tauxMensuel == 0m
            ? request.Mensualite * nombrePeriodes
            : request.Mensualite * (1m - PuissanceDecimal(1m + tauxMensuel, -nombrePeriodes)) / tauxMensuel;

        decimal montantEmpruntable = Arrondir(montantEmpruntableBrut);

        // Réutilisation directe du moteur d'amortissement de l'onglet 1
        var simulation = CalculerRemboursement(new RemboursementRequest(
            MontantPret: montantEmpruntable,
            TauxAnnuel: request.TauxAnnuel,
            NombreAnnees: request.NombreAnnees,
            PremiereEcheance: request.PremiereEcheance
        ));

        return new MontantEmpruntableResponse(
            MontantEmpruntable: montantEmpruntable,
            CoutPret: simulation.CoutPret,
            MontantTotal: simulation.MontantTotal,
            PartInterets: simulation.PartInterets,
            EcheancierMensuel: simulation.EcheancierMensuel,
            EcheancierAnnuel: simulation.EcheancierAnnuel
        );
    }

}
