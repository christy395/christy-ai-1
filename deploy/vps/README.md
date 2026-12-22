# Deploy Christy AI 1 Nano to the Enzonic VPS

This deploys the **project's own PyTorch Nano checkpoint**. It does not call OpenAI, Anthropic, Ollama, or another hosted AI model.

## GitHub Actions secrets

In the repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `VPS_HOST`: the VPS public IP address or hostname.
- `VPS_USER`: optional SSH user override (defaults to `ubuntu`).
- `VPS_PORT`: optional SSH port override (defaults to `30040`).
- `VPS_SSH_PRIVATE_KEY`: recommended; the private SSH key whose public key is already authorized for that VPS user.
- `VPS_PASSWORD`: optional alternative when SSH password authentication is enabled on the VPS. Add this as a GitHub Actions secret only. Never paste it into chat, issues, workflow files, or repository files.

The workflow prefers `VPS_SSH_PRIVATE_KEY` when both authentication secrets are present. Password authentication may be disabled by the VPS provider; in that case, use an SSH key instead.

## Run deployment

1. Wait for **Train Christy AI 1 Nano** to finish successfully and produce its artifact.
2. Open **Actions → Deploy Christy AI 1 to Enzonic VPS → Run workflow**.
3. Keep the default training run ID and artifact name, unless deploying another completed run.

The workflow copies the backend and checkpoint to `/opt/christy-ai-1`, builds the CPU-only PyTorch container, starts the model API plus a temporary HTTPS Cloudflare Quick Tunnel, and tests an actual Nano response. The temporary tunnel URL appears in the deployment job summary.

## Connect the website

Set the HTTPS tunnel URL from the successful deployment job summary as the Cloudflare Worker variable `AI_BACKEND_URL`. Do not use the VPS shared IP and SSH port for this variable.

**Temporary tunnel note:** a Quick Tunnel URL can change after the VPS/container is recreated. It is suitable for a first demonstration; a named Cloudflare Tunnel and a dedicated hostname are better for a permanent deployment.
