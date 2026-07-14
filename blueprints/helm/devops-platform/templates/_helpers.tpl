{{- define "devops-platform.name" -}}{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" }}{{- end }}
{{- define "devops-platform.fullname" -}}{{- printf "%s-%s" .Release.Name (include "devops-platform.name" .) | trunc 63 | trimSuffix "-" }}{{- end }}
{{- define "devops-platform.labels" -}}app.kubernetes.io/name: {{ include "devops-platform.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/version: {{ .Chart.AppVersion | quote }}
app.kubernetes.io/managed-by: {{ .Release.Service }}{{- end }}