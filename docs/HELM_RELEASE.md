# Helm release guide

Use semantic chart versions. Run `helm lint` and `helm template` for every pull request. Package and publish the chart only after quality and security gates pass. Promote by changing values in the GitOps repository; Argo CD performs the cluster reconciliation.
