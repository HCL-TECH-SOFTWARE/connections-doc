# What's new in HCL Connections 8.0 CR16

Find out about features that are new or updated in this release of HCL Connections.

- See the article [Update Strategy for HCL Connections 8.0](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0101180) on the HCL Support site to obtain the latest updates for Connections Server, including required critical updates.

- **Download** HCL Connections 8.0 CR16 from the [My HCLSoftware](https://my.hcltechsw.com/) (MHS) portal, and the latest Component Pack from [Harbor](https://hclcr.io/harbor/projects/16/repositories).

## What's New in HCL Connections 8.0 CR16 and Component Pack 8 CR16 {#section_hgz_3dy_clb .section}

### HCL Connections 8.0 CR16 fix list

- A number of fixes have been deployed for this release to address several issues. For more information on these fixes, see [Connections 8.0 Cumulative Release (CR) List](https://support.hcltechsw.com/csm?id=kb_article&sysparm_article=KB0102882).

### System requirements

!!! attention

    The HCL Connections System Requirements and Kubernetes Runtime documentation have been updated to provide clearer guidance on supported packages. The System Requirements now focus solely on the Connections Server, while the Kubernetes Runtime documentation—now titled Kubernetes Runtime and Component Pack Middleware—covers all Kubernetes environment and Component Pack requirements.

- Refer to the [HCL Connections 8.0 CR16 Server System Requirements](system_requirements.md).
- For the Connections 8.0 CR16 Component Pack, refer to:

    - [Kubernetes Runtime and Component Pack Middleware](../../admin/install/cp_kubernetes_runtime.md).
    - [Prerequisites for Component Pack](../../admin/install/cp_prereqs.md).


### Collabora Online {#section_collabora_online .section}

HCL Connections 8.0 CR16 adds Draw file support for Collabora Online. You can now edit ODG and FODG files, and preview OTG, VSD, VSDX and VSDM files, directly in the Files application.

Collabora Online brings an enterprise-grade, high-fidelity document editing experience to the Files application. Serving as a modern alternative to HCL Docs, it enables real-time viewing and co-authoring of office documents directly in your browser.

Built on a flexible containerized architecture, Collabora Online deploys directly within your own self-hosted infrastructure (on-premises or private cloud), giving you control over your data. Collabora Online requires a separate entitlement for viewing and editing that is not included with standard HCL Connections licenses. For more information, see the [Collabora for HCL Software announcement article](https://support.hcl-software.com/csm?id=kb_article&sysparm_article=KB0135306).

For details, see [Installing and configuring Collabora Online](../../admin/admin/t_admin_inst_config_collabora.md) and [Editing files with Collabora Online](../../admin/install/t_edit_collabora_files.md).

### Updated Tiny Editors for HCL Connections {#section_tinymce .section}

The editor now adds the ability to insert images and videos from Connections Files. This capability is available in the new release of Tiny Editors for HCL Connections with CR16.

To install or upgrade, see [Installing and configuring Tiny Editors for HCL Connections](../../admin/install/tiny_editors/c_tiny-editors.md).

### Connections Engagement Center improvements {#section_cec_improvements .section}

#### Improved News Slider navigation {#section_cec_news_slider .section}

The arrow buttons in the News Slider widget have been repositioned so they no longer cover news headlines or images, even when the widget is placed in a small layout box. Administrators can also turn off the preview of the next article in the slider.

For details, see [News - Slider](../../connectors/icec/cec-news-slider.md).

#### Improved thumbnails in the Media Gallery widget {#section_cec_media_gallery .section}

Thumbnails in the Media Gallery widget are now sharper and clearer, so it's easier to see your community's photos and videos at a glance.

For details, see [Media Gallery](../../connectors/icec/cec-media_gallery.md).

### Microsoft Teams app updates {#section_teams .section}

The Connections app for Microsoft Teams now uses Microsoft Teams manifest schema v1.26. The sample manifest in the `connections-samples` repository includes all required version 1.26 properties, such as `supportsChannelFeatures`. Properties removed in earlier schema versions, such as `packageName`, must not be added back to the manifest. The Azure app configuration steps and reference links have also been updated.

When you upgrade HCL Connections, the Teams app that you previously uploaded to your tenant does not update automatically. A new section describes how to rebuild the app package, increment the manifest `version`, and upload the new version in the Microsoft Teams admin center.

For details, see [Setting up the Connections app for the Microsoft Teams client](../../connectors/admin/t_ms_teams_set_up_conn_app_for_ms.md) and [Updating an existing Teams app installation](../../connectors/admin/t_ms_teams_set_up_conn_app_for_ms.md#section_update_existing).


### Action required: Azure OIDC with WebSphere {#section_oidc .section}

When you configure OpenID Connect (OIDC) with Microsoft Entra ID (Azure AD), you must now delete the `com.ibm.websphere.security.DeferTAItoSSO` global security custom property if it exists, unless your environment uses SAML single sign-on. 

For details, see [Updating WebSphere to support Azure AD OIDC authentication for Connections](../../admin/secure/t_azure_oidc_websphere.md).

## Documentation updates and additions {#section_doc_updates .section}

- **Support statement:** The [HCL Connections Support Statement](../plan/r_install_support_statements.md) now states that HCL does not test or support migrations from one database vendor to another.
- **Desktop plugins:** The policy and settings references for [Windows](../../connectors/enduser/r_files_prefs_and_policies_windows.md) and [Mac](../../connectors/enduser/r_policies_prefs_for_mac.md) now include the `LargeFileSize` setting, which sets the upload size threshold for the large file upload protocol.
- **Configuration properties:** [Properties that you can change only by editing the XML file](../../admin/admin/r_admin_common_props_edit-xml.md) now lists default values and descriptions for additional `LotusConnections-config.xml` properties.
- **Upload through IBM HTTP Server:** [Configuring file uploads through IBM HTTP Server](../../admin/install/t_install_post_files_uploads.md) now includes NFS considerations and steps to verify that shared storage files are immediately visible to the IBM HTTP Server and WebSphere hosts before you enable the feature.
- **Purge personal trash:** [Files configuration properties](../../admin/admin/r_admin_files_config_properties2.md) now documents the `scheduledTasks.PurgePersonalTrash` properties, which control a scheduled task that permanently deletes files that have been in a user's personal trash for a set number of days. The task is disabled by default.

## How to guides

As continuous improvements are made to HCL Connections, new and updated how-to guides are available to help you get the most out of your Connections environment. For details, see [How to guides](../../guide_me/how_to_guides/how_to_guides.md).

For this release of HCL Connections, the following how-to guides have been added or updated:

- [How to configure LDAP search settings in the Profiles Population Wizard](../../guide_me/how_to_guides/ConfigureLdapPopulation.md) – This guide provides instructions for configuring LDAP search settings in the Profiles Population Wizard.
- [Requirements for db2jcc_license_cu.jar with IBM DB2 v12.1](../../guide_me/how_to_guides/db2_v121_jdbc_requirements.md) – This guide explains how to handle the `db2jcc_license_cu.jar` requirement when deploying or upgrading HCL Connections with IBM DB2 v12.1.

## Interested in Connections Mobile?

Check out the App Store for iOS or Google Play for Android for the latest information and release. Refer to [HCL Connections Mobile](https://help.hcltechsw.com/connectionsmobile/index.html) product documentation for additional information.
