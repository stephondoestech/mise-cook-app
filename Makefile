SHELL := /bin/bash

.PHONY: install dev dev-api lint test build format

install:
	yarn install --frozen-lockfile

dev-all:
	concurrently "yarn workspace frontend dev" "yarn workspace backend dev"

dev:
	yarn workspace frontend dev

dev-api:
	yarn workspace backend dev

lint:
	yarn workspaces run lint

test:
	yarn workspaces run test

build:
	yarn workspaces run build

format:
	yarn workspaces run format
