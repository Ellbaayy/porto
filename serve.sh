#!/usr/bin/env bash
DIR="$(cd "$(dirname "$0")" && pwd)"
export PATH="$DIR/node-bin/bin:$PATH"
cd "$DIR"
case "${1:-dev}" in
  dev)
    npm run dev
    ;;
  build)
    npm run build
    ;;
  *)
    echo "Usage: $0 [dev|build]"
    echo "  dev   - Start development server (default)"
    echo "  build - Build for production"
    ;;
esac
