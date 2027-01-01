#!/bin/sh
# Copies the browser runtime in and writes the agent files.
# sh build.sh [address of Does It Add Up]
set -eu
CHECKER=${1:-https://pejuponraj-prog.github.io/does-it-add-up}
CHECKER=${CHECKER%/}
REVISION=9211d76cf2d532b027127bc1aca3ef78b112964b
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git init -q "$work/web"
git -C "$work/web" fetch -q --depth 1 https://github.com/cognizant-ai-labs/agentic-web "$REVISION"
git -C "$work/web" checkout -q FETCH_HEAD
skill="$work/web/skills/agentify-website"
rm -rf runtime
cp -R "$skill/runtime" runtime
origin=$(printf %s "$CHECKER" | sed -E 's#^(https?://[^/]+).*#\1#')
# The runtime names a partner's tool after the path of its address.
tool=$(printf %s "${CHECKER#"$origin"}/does_it_add_up" | sed -e 's#^/##' -e 's#[^A-Za-z0-9_]#_#g')
sed -e "s#@CHECKER@#$CHECKER#g" -e "s#@TOOL@#$tool#g" bill_desk.source.hocon > bill_desk.hocon
sed -e "s#@ORIGIN@#$origin#g" manifest.source.json > agent-manifest.json
sed -i.bak -E "s#\"https?://[^\"]*\"#\"$CHECKER/\"#" config.js && rm config.js.bak
node "$skill/scripts/build_network.mjs" bill_desk.hocon --manifest agent-manifest.json
