# Deploy Christy AI 1 Nano to the Enzonic VPS

This deploys the **project's own PyTorch Nano checkpoint**. It does not call OpenAI, Anthropic, Ollama, or another hosted AI model.

## GitHub Actions secrets

In the repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `VPS_HOST`: the VPS public IP address or hostname.
- `VPS_USER`: optional SSH user override (defaults to `ubuntu`).
- `VPS_PORT`: optional SSH port override (defaults to `30040`).
- `VPS_SSH_PRIVATE_KEY`: the private SSH key whose public key is already authorized for that VPS user.

Do not paste SSH passwords or private keys into chat, issues, or repository files. If the VPS does not yet authorize the key, ask the server owner to add its public key.

## Run deployment

1. Wait for **Train Christy AI 1 Nano** to finish successfully and produce its artifact.
2. Open **Actions → Deploy Christy AI 1 to Enzonic VPS → Run workflow**.
3. Keep the default training run ID and artifact name, unless deploying another completed run.

The workflow copies the backend and checkpoint to `/opt/christy-ai-1`, builds the CPU-only PyTorch container, and starts the model API plus a temporary HTTPS Cloudflare Quick Tunnel. The temporary tunnel URL appears in the deployment job summary.

## Connect the website

Send the temporary HTTPS tunnel URL from the job summary. It must be connected to the Cloudflare Worker as the `AI_BACKEND_URL` variable. The Worker already proxies `/api/chat` to that backend and its health endpoint reports whether the binding exists.

**Temporary tunnel note:** a Quick Tunnel URL can change after the VPS/container is recreated. It is suitable for a first online demonstration; a named Cloudflare Tunnel and a dedicated hostname are better for a permanent deployment.
