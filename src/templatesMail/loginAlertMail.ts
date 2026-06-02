export const loginAlertMailTemplate = (
  firstName: string | null | undefined,
  loginDateIso: string
) => {
  const displayName = firstName?.trim() ? firstName : "utilisateur";

  return `
    <h1>Nouvelle connexion detectee</h1>
    <p>Bonjour ${displayName},</p>
    <p>Une connexion a ete effectuee sur votre compte.</p>
    <p><strong>Date:</strong> ${new Date(loginDateIso).toLocaleString("fr-FR")}</p>
    <p>Si ce n'etait pas vous, changez votre mot de passe immediatement.</p>
  `;
};
