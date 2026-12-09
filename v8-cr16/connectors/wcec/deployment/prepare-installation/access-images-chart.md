---
title: Accessing Container Images and Helm Chart
tags:
    - CEC (WebEngine)
    - Container images
    - Helm charts
    - Harbor
    - Access
    - Credentials
    - Repository
    - Download
---

# Accessing container images and Helm chart

CEC is available through the HCL Software portals for customers licensed for HCL Connections with the Engagement Center component.

To deploy HCL Connections Engagement Center (WebEngine), you need to access the container images and Helm chart from the HCL Harbor container registry.

Customers with entitlements to CEC can access the container images and Helm charts from the **[HCL Harbor container repository](https://hclcr.io/)**.

## Harbor container registry

**Registry URL:** `hclcr.io/cnx-cec`

#### Authentication

To pull images from Harbor, you need to authenticate:

```bash
# Login to harbor registry
docker login hclcr.io -u <your-email> -p <your-api-key>

# Or for Kubernetes, create an image pull secret
kubectl create secret docker-registry hcl-harbor-secret \
  --docker-server=hclcr.io \
  --docker-username=<your-email> \
  --docker-password=<your-api-key> \
  -n connections
```

#### Available images

| Image | Description     |
|-------|-----------------|
| `hclcr.io/cnx-cec/cnx-cec/hcl-cnx-cec-deployment` | CEC Helm Chart  |
| `hclcr.io/cnx-cec/cnx-cec/webengine` | CEC (WebEngine)   |
| `hclcr.io/cnx-cec/cnx-cec/logging-sidecar` | Logging Sidecar |

### Helm chart

The Helm chart for deploying CEC is available from the HCL OCI registry. OCI registries do not use `helm repo add`, so log in to the registry with Helm instead.

1. Log in to the registry with Helm:

    ```bash
    echo "<your-api-key>" | helm registry login hclcr.io --username <your-email> --password-stdin
    ```

2. Find the available chart versions:

    ```bash
    helm show all oci://hclcr.io/cnx-cec/cnx-cec/hcl-cnx-cec-deployment --devel | grep "^version"
    ```

    !!! note

        The `--devel` option includes pre-release chart builds in the lookup. Without it, Helm reports no matching version.

3. Pull the chart by using a version from the previous step:

    ```bash
    helm pull oci://hclcr.io/cnx-cec/cnx-cec/hcl-cnx-cec-deployment --version <version>
    ```

#### Chart version and CEC release

To see which CEC release a chart version contains, open the [hcl-cnx-cec-deployment artifacts page](https://hclcr.io/harbor/projects/114/repositories/cnx-cec%2Fhcl-cnx-cec-deployment/artifacts-tab) in Harbor.

## Entitlement and licensing

### User session tracking

CEC deployments can be configured to track user session consumption for licensing purposes.

### Exporting usage reports

Usage reports can be manually exported for compliance and auditing purposes. Contact your HCL representative for details on licensing requirements.




