# Configuring single sign-on between Microsoft Teams and Connections {#t_ms_teams_configure_teams_sso .task}

Authentication between Connections for the Microsoft Teams app and the Connections server is handled using single sign-on \(SSO\). This way, as long as the user's email address in Microsoft Teams matches the email address of the Connections user, the user won't be prompted to log in to Connections.

## Before you begin

Make sure you've completed [Configuring an Azure app to support the Microsoft Teams app](t_ms_teams_config_azure_app.md).

## Procedure

The authentication schema is set in the `integrations.msteams.auth.schema` property of the `connections-env.yml` configuration override (configmap key `ms-teams-auth-schema`) when you [Set up Microsoft Teams integration](../../admin/install/cp_install_services_tasks.md#teams_integ). It accepts the following values:

|Schema|Authentication method|
|------|---------------------|
|`0`|WebSphere single sign-on \(single-tenant\). Legacy.|
|`1`|WebSphere single sign-on \(multi-tenant\). Legacy and deprecated.|
|`2`|WebSEAL / ISAM. Legacy.|
|`3`|**Single sign-on through the WebSphere OIDC Relying Party TAI — the standard value for on-premises deployments.** See [Updating WebSphere to support single sign-on with Connections for Microsoft Teams](t_ms_teams_update_websphere_for_sso.md).|
|`4`|Single sign-on through a custom token exchange URL that you provide. See [Configuring custom token URL single sign-on with Connections for Microsoft Teams](t_ms_teams_sso_configure_customer_token_url.md).|

Most on-premises deployments use schema `3`.

!!! note

    The `integrations.msteams.auth.sso.url` property \(configmap key `ms-teams-auth-sso-url`\) must be set for every schema. For schema `3`, set it to `https://<connections_host>/profiles/oidc/session`; for schema `4`, set it to your custom token exchange URL. If this value is left empty, the Connections tab in Microsoft Teams does not finish loading, whichever schema you choose.

**Important:** Like the chat integration for Teams, the SSO setup requires that the email address for the user's Teams identity matches the email address in Connections.

## What to do next

[Set up Microsoft Teams integration](../../admin/install/cp_install_services_tasks.md#teams_integ)