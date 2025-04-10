# We are using multi stage  builds here to remove the stuff in the image that we only need to build the docker image.
#https://docs.docker.com/build/building/multi-stage/
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /backend

EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src

# Install Node.js and npm
RUN apt-get update && \
    apt-get install -y curl && \
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    npm install -g npm@latest

COPY /src .

RUN dotnet build "TimeToTeach.WebApi" -c Release
RUN dotnet publish "TimeToTeach.WebApi" --no-restore -c Release -o /backend/publish

WORKDIR TimeToTeach.WebApp

# Install npm packages and build the frontend
RUN npm install
RUN npm run build:prod

RUN ls

RUN mv dist /backend/publish/webapp

# Build runtime image
FROM base AS final

WORKDIR /app
COPY --from=build /backend/publish .

RUN ls


ENTRYPOINT ["dotnet", "TimeToTeach.WebApi.dll"]