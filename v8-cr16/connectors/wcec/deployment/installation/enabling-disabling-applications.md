---
title: Enabling and disabling applications
tags:
    - CEC (WebEngine)
    - applications
    - Helm
    - configuration
    - deployment
    - enable
    - disable
    - webEngine
    - YAML
---
# Enabling and disabling applications

The CEC standalone Helm chart (`hcl-cnx-cec-deployment`) only includes the `webEngine` application. You do not need to explicitly enable or disable other applications — they are not present in this chart.

The `webEngine` application is enabled by default. If you need to explicitly set it in your custom values file, add:

```yaml
# Specify which applications to deploy and configure
applications:
  webEngine: true
```

!!! warning

    Do **not** include other application keys (such as `core`, `contentComposer`, `digitalAssetManagement`, `haproxy`, `persistence`, etc.) in your custom values file. These applications are part of the full DX Compose Helm chart, not the CEC standalone chart. Including them will cause a schema validation error and the Helm installation will fail.
