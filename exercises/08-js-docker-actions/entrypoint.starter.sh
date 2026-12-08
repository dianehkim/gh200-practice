#!/bin/sh -l
# Copy to .github/actions/hello-docker/entrypoint.sh
# (If you edit on Windows, make sure the file uses LF line endings, not CRLF.)

# TODO 1: print "Hello from Docker, <first argument>"

os=$(grep PRETTY_NAME /etc/os-release | cut -d= -f2 | tr -d '"')

# TODO 2: write os=<value> as an output
