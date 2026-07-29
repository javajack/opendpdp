{{- define "opendpdp-docs.name" -}}
opendpdp-docs
{{- end }}

{{- define "opendpdp-docs.labels" -}}
app.kubernetes.io/name: {{ include "opendpdp-docs.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/version: {{ .Chart.AppVersion | quote }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
{{- end }}
