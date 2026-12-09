# Updating WebSphere to support single sign-on with Connections for Microsoft Teams {#t_ms_teams_update_websphere_for_sso .task}

Authentication between the Connections for Microsoft Teams app and the Connections server is handled using single sign-on \(SSO\). This way, as long as the user's email address in Microsoft Teams matches the email address of the Connections user, the user won't be prompted to log in to Connections.

Make sure you've completed [Configuring an Azure app to support the Microsoft Teams app](t_ms_teams_config_azure_app.md), which provides the tenant ID used below.

Single sign-on is accomplished by setting up a trust relationship between the Connections server and Microsoft Azure using the WebSphere OpenID Connect Relying Party Trust Association Interceptor \(OIDC Relying Party TAI\). When the Connections app in Microsoft teams connects to the Connections server, it obtains a JSON Web Token \(JWT\) from Microsoft Azure with the user's identity. This token is presented to the OIDC Relying Party TAI at the Connections server and verified. If valid, the user's identity is used to create tokens that are valid for accessing Connections resources.

!!! important
    
    Like the chat integration for Teams, this SSO setup does require that the email address for the user's Teams identity matches the email address in Connections.

!!! note

    -   The OIDC Relying Party TAI is setup to intercept only a single endpoint in Connections \(/profiles/oidc/session\). This endpoint is not used by any other Connections services, so enabling the TAI will not interfere with existing authentication infrastructure.
    -   The OIDC Replying Party TAI code is shipped as part of WebSphere Application Server. It is recommended that you are running WebSphere 8.5.5.18 which contains all required fixes. However, if you are running an earlier version of WebSphere, you must install at least version 1.3.0 of the OIDC jar. Find the latest version from [https://www.ibm.com/support/pages/node/290565](https://www.ibm.com/support/pages/node/290565).


1.  As the WebSphere administrator, in the administrative console, click **Security** \> **Global security** \> **Web and SIP security ** \> **Trust association** .

2.  Click **Interceptors** \> **New** to add an interceptor.

3.  For the interceptor class name, enter com.ibm.ws.security.oidc.client.RelyingParty

4.  Add the following properties and values:

|Property|Value|
|--------|-----|
|provider\_1.useJwtFromRequest|required|
|provider\_1.identifier|cnx\_azure <br></br> This must be a unique name of an OIDC provider on this instance. Any name is usable as long as it does not conflict with other OIDC provider names.|
|provider\_1.issuerIdentifier|`https://login.microsoftonline.com/{teams_tenant_id}/v2.0` <br></br> This must match the "iss" claim from the JWT.​​​​​​​|
|provider\_1.jwkEndpointUrl|`https://login.microsoftonline.com/{teams_tenant_id}/discovery/v2.0/keys` <br></br> Find this value using the Microsoft OIDC configuration endpoint for your tenant: `https://login.microsoftonline.com/{teams_tenant_id}/v2.0/.well-known/openid-configuration`|
|provider\_1.interceptedPathFilter|/profiles/oidc/session|
|provider\_1.audiences|ALL\_AUDIENCES|
|provider\_1.setLtpaCookie|true|
|provider\_1.userIdentifier|email<br />This forces the connections server to use the email claim from the JWT as the identifier of the user.|
|provider\_1.useRealm|defaultWIMFileBasedRealm|

5.  Add the OpenID Connect Relying Party TAI class to com.ibm.websphere.security.InvokeTAIbeforeSSO:

    1.  Click Security \> Global security and then click Custom properties

    2.  Check the list for `com.ibm.websphere.security.InvokeTAIbeforeSSO`. At the end of the existing value, add `",com.ibm.ws.security.oidc.client.RelyingParty"`.

        !!! note

            This begins with a comma.

    3.  Click **OK**.

6.  Disable `com.ibm.websphere.security.disableGetTokenFromMBean`,as when this is enabled, the LptaToken2 coming from /profiles/oidc/session cannot be used to access others' apps in different JVMs.

    1.  Click **Security** \> **Global security**.

    2.  Click **Custom Properties**.

    3.  Find the property called `com.ibm.websphere.security.disableGetTokenFromMBean`

    4.  Click and and change the value from true to `false`.

    5.  Save the configuration.

7.  Configure the trusted realms to include the JWT issuer:

    1.  Click **Security** \> **Global security** .

    2.  In the User account repository section, click **Configure**.

    3.  In the Related Items section, click **Trusted authentication realms - inbound** \> **Add External Realm**.

    4.  In the External realm name field, enter the issuer name that is used by the JWT (same as provider_1.issuerIdentifier above).

    5.  Click **OK**.

8.  Ensure the WebSphere trust store trusts the Microsoft certificate authorities that sign the OIDC endpoint. To validate a token, the OIDC Relying Party TAI makes an outbound HTTPS call to `login.microsoftonline.com` to download the JWT signing keys. If WebSphere does not trust the certificate chain presented by that endpoint, the call fails with `CWPKI0022E` \(SSL handshake failure: "unable to find valid certification path"\), which the TAI reports as `CWTAI2047E` \("No key was found to verify the signature"\) — a misleading message, because the real cause is the missing trust, not a missing key.

    !!! important

        `login.microsoftonline.com` is served by more than one certificate authority, so retrieving a single certificate from the port is not reliable — a later connection can present a certificate that chains to a different root. Make sure the trust store contains both of the root certificate authorities that sign these endpoints: **DigiCert Global Root G2** and **Microsoft RSA Root Certificate Authority 2017**.

    1.  Click **Security** \> **SSL certificate and key management**.

    2.  Click **Key stores and certificates**.

    3.  Select the cell default trust store and click **Signer certificates**. On a Network Deployment cell this is **CellDefaultTrustStore**; on a stand-alone application server profile it is **NodeDefaultTrustStore** \(a stand-alone profile has no **CellDefaultTrustStore**\).

    4.  Add each required signer certificate. Click **Retrieve from port** \(Host `login.microsoftonline.com`, Port `443`, any alias such as `Azure`\) to fetch the certificate presented on that connection, or click **Add** to import a root certificate authority from a file. Repeat until both **DigiCert Global Root G2** and **Microsoft RSA Root Certificate Authority 2017** are present in the trust store.

    5.  Click **OK** and save the changes.

9.  Synchronize all nodes. \(On a stand-alone application server profile there are no nodes to synchronize; skip this step.\)

10. Restart the WebSphere server.


[Set up Microsoft Teams integration](../../admin/install/cp_install_services_tasks.md#teams_integ)

