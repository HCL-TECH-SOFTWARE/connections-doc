
# Preparing CEC deployment configuration

Create a configuration file that fits the needs of your target CEC (WebEngine) deployment. The configuration file is the heart of your deployment using Helm. It defines how CEC (WebEngine) is deployed to supported platforms, and how it behaves during runtime operations. This section explains how to create your own configuration file and how to leverage the existing `values.yaml` inside the Helm Chart. It also explains how to optionally overwrite settings in case the default set may not be sufficient.

This documentation refers to custom configuration file as `custom-values.yaml`. You may name your custom configuration file as preferred.

Additional information on other custom configurations are discussed on the succeeding sections. 

## Overriding the storage class name

The Helm chart defaults to a storage class name of `manual`. If you created a different `StorageClass` during the [Persistent volumes](./persistent-volumes.md) preparation step (for example, `cnx-cec-v2-nfs-storage`), you **must** override the storage class name in your `custom-values.yaml` so that the PersistentVolumeClaims created by the Helm chart can bind to your PersistentVolumes.

Add the following to your `custom-values.yaml`, replacing the `storageClassName` value with the name of the StorageClass you created:

```yaml
volumes:
  webEngine:
    customization:
      storageClassName: "cnx-cec-v2-nfs-storage"
    log:
      storageClassName: "cnx-cec-v2-nfs-storage"
```

The chart applies the override to both volumes that the `cnx-cec-web-engine-0` pod uses: `customization` and `log`. The `storageClassName` value must match the `storageClassName` on the PersistentVolumes that you created in [Persistent volumes](./persistent-volumes.md).

### Verifying the storage class override

After you install the chart, verify that the PersistentVolumeClaims are bound:

```sh
kubectl get pvc -n connections
```

Both claims for the web engine must show the `Bound` status. If they show `Pending`, or if the `cnx-cec-web-engine-0` pod stays in the `Pending` state with an "unbound immediate PersistentVolumeClaims" error message, the storage class name in your custom values file does not match the storage class name on your PersistentVolumes.

!!! warning
    
    If the `storageClassName` in your custom values does not match the `storageClassName` defined on your PersistentVolumes and StorageClass, the deployment will fail because the PersistentVolumeClaims cannot find a matching storage class.
