# Política de solo lectura para developer-portfolio
path "secret/data/developer-portfolio/*" {
  capabilities = ["read"]
}

path "secret/metadata/developer-portfolio/*" {
  capabilities = ["read", "list"]
}
