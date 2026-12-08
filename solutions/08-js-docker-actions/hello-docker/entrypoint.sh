#!/bin/sh -l
# Location: .github/actions/hello-docker/entrypoint.sh

echo "Hello from Docker, $1"

os=$(grep PRETTY_NAME /etc/os-release | cut -d= -f2 | tr -d '"')

# The runner mounts the GITHUB_OUTPUT file into the container, so this works the same way
echo "os=$os" >> "$GITHUB_OUTPUT"
