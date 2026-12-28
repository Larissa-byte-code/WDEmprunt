
WDEmprunt API — Migration WinDev vers ASP.NET Core & SQL Server

API RESTful développée avec ASP.NET Core (.NET 10) et Entity Framework Core, issue de la modernisation et réécriture d'une application métier WinDev (PC Soft) dédiée à la gestion des prêts, emprunts et suivis des remboursements/restitutions.

 Objectif du Projet

Ce projet illustre la transition d'une architecture lourde/monolithique WinDev / HyperFileSQL vers une architecture backend moderne, découpée en couches et exposée via des endpoints REST sécurisés :
• Conservation intégrale des règles métier : Gestion des emprunteurs, calcul des échéances, suivi des états (en cours, soldé, en retard) et contrôles d'intégrité.
• Modernisation de l'accès aux données : Migration du modèle relationnel vers SQL Server avec Entity Framework Core (Code First et configurations Fluent API).
• Architecture découplée : Séparation claire entre les contrôleurs HTTP, les services métier, les entités et les DTOs.
