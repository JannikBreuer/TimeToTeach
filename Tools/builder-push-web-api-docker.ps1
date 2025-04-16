docker build --force-rm -f "../src/TimeToTeach.WebApi/Dockerfile" -t janniksregistry.azurecr.io/time-to-teach ../

az acr login --name janniksregistry.azurecr.io

docker push janniksregistry.azurecr.io/time-to-teach